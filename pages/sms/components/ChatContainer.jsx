import { ArrowDownward as ArrowDownwardIcon } from "@mui/icons-material";
import { Button } from "flowbite-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import useResizeObserver from "use-resize-observer";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import ChatInput from "../../../components/ChatInput";
import ChatMessageList from "../../../components/ChatMessageList";
import CircularLoading from "../../../components/CircularLoading";
import { useUserContext } from "../../../contexts/UserContext";
import { ENDPOINT } from "../../../utils/env";
import { POST } from "../../../utils/request";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

const ChatContainer = ({ profile, isAdmin, chatUIWidth }) => {
  const { user } = useUserContext();
  const [messages, setMessages] = useState(null);
  const [file, setFile] = useState(null);
  const [newMessage, setNewMessage] = useState({
    text: "",
    file: "",
    school: profile.school.id,
    school_class: profile.school_class.id,
    campus: profile.campus?.id || "",
  });

  const chatRef = useRef(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [hasScrolledInitially, setHasScrolledInitially] = useState(false);

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxSlides, setLightboxSlides] = useState([]); // [{ src }...]

  const fileBlobMapRef = useRef(new WeakMap());
  const createdBlobUrlsRef = useRef(new Set());

  const getMsgImageSrc = (msg) => {
    if (!msg?.file) return null;

    // server string path
    if (typeof msg.file === "string") {
      if (/\.(png|jpe?g|gif|webp)$/i.test(msg.file)) return ENDPOINT + msg.file;
      return null; // not an image
    }

    // local File object
    if (msg.file instanceof File) {
      if (!msg.file.type?.startsWith?.("image/")) return null;
      let blob = fileBlobMapRef.current.get(msg.file);
      if (!blob) {
        blob = URL.createObjectURL(msg.file);
        fileBlobMapRef.current.set(msg.file, blob);
        createdBlobUrlsRef.current.add(blob);
      }
      return blob;
    }

    return null;
  };

  const buildImageSlidesFromMessages = (msgs) => {
    if (!msgs) return [];
    const srcs = msgs.map((m) => getMsgImageSrc(m)).filter(Boolean);
    const seen = new Set();
    const slides = srcs
      .filter((s) => {
        if (seen.has(s)) return false;
        seen.add(s);
        return true;
      })
      .map((s) => ({ src: s }));
    return slides;
  };

  const handleImageClick = (msg) => {
    const slides = buildImageSlidesFromMessages(messages || []);
    const imageMsgs = (messages || []).filter((m) => !!getMsgImageSrc(m));
    let idx = imageMsgs.findIndex((m) => m === msg);

    if (idx === -1) {
      const src = getMsgImageSrc(msg);
      idx = slides.findIndex((s) => s.src === src);
    }

    if (slides.length === 0) return;

    setLightboxSlides(slides);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setLightboxOpen(true);
  };

  useEffect(() => {
    return () => {
      // revoke any created blob URLs
      createdBlobUrlsRef.current.forEach((b) => {
        try {
          URL.revokeObjectURL(b);
        } catch (_) {}
      });
      createdBlobUrlsRef.current.clear();
    };
  }, []);

  // Poll messages
  useEffect(() => {
    if (!profile) return;

    const fetchMessages = () => {
      submitRequest({
        url: "/teacher/school-messages",
        method: "GET",
        params: {
          school_id: profile.school.id,
          campus_id: profile.campus?.id || "",
          school_class_id: profile.school_class.id,
        },
        onSuccess: (response) => {
          if (response.messages) {
            // If we already have messages and user is not at bottom, compute delta
            if (messages && !isAtBottom) {
              const prevLen = Array.isArray(messages) ? messages.length : 0;
              const newLen = Array.isArray(response.messages)
                ? response.messages.length
                : 0;
              const delta = newLen - prevLen;
              if (delta > 0) {
                // Only increment unread when there are *additional* messages
                setUnreadCount(() => delta);
              }
            }

            // === preserve your "length check before updating" behavior ===
            // Only replace local messages when lengths differ (minimally invasive)
            if (messages) {
              const prevLen = Array.isArray(messages) ? messages.length : 0;
              const newLen = Array.isArray(response.messages)
                ? response.messages.length
                : 0;
              if (prevLen < newLen) {
                setMessages(() => response.messages);
              }
              // if same length, we avoid replacing messages to preserve scroll/refs
            } else {
              setMessages(() => response.messages);
            }

            // Scroll to bottom only on first load
            if (!hasScrolledInitially && response.messages.length > 0) {
              setTimeout(() => {
                chatRef.current?.scrollTo({
                  top: chatRef.current.scrollHeight,
                  behavior: "smooth",
                });
                setIsAtBottom(true);
                setHasScrolledInitially(true);
              }, 0);
            }
          } else if (response.error) {
            // toastMessage("error", response.error);
          }
        },

        onError: (res) => {
          toast.error(res.error || "Couldn't fetch messages");
        },
      });
    };

    // initial fetch + polling
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
    // keep messages and isAtBottom in deps so we use latest values when fetchMessages runs
  }, [profile, messages, isAtBottom, hasScrolledInitially]);

  // Send message (text or file) — keep your original length behavior, but scroll after send
  const sendMessage = () => {
    if (!newMessage.text.trim() && !newMessage.file) return;

    const now = new Date();
    const newMsg = {
      id: Date.now(),
      user: user,
      sender: user,
      text: newMessage.text.trim(),
      file: newMessage.file,
      is_teacher: isAdmin,
      is_student: !isAdmin,
      date_time_added: now.toISOString(),
    };

    // optimistic add locally
    setMessages((prev) => (prev ? [...prev, newMsg] : [newMsg]));

    // Scroll to bottom after YOU send (text or file)
    setTimeout(() => {
      chatRef.current?.scrollTo({
        top: chatRef.current.scrollHeight,
        behavior: "smooth",
      });
      setIsAtBottom(true);
      setUnreadCount(0);
    }, 0);

    const formData = new FormData();
    Object.entries(newMessage).forEach(([k, v]) => formData.append(k, v));
    setNewMessage({ ...newMessage, text: "", file: "" });
    setFile(null);

    POST({
      url: "/teacher/school-messages",
      body: formData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        if (response.status === "success") {
          // update with server canonical list (keep your length-check idea: update when length differs)
          if (messages) {
            const prevLen = Array.isArray(messages) ? messages.length : 0;
            const newLen = Array.isArray(response.messages)
              ? response.messages.length
              : 0;
            if (prevLen !== newLen) setMessages(response.messages);
          } else {
            setMessages(response.messages);
          }

          // after server response ensure we're scrolled to bottom (in case server re-ordered)
          setTimeout(() => {
            chatRef.current?.scrollTo({
              top: chatRef.current.scrollHeight,
              behavior: "smooth",
            });
            setIsAtBottom(true);
            setUnreadCount(0);
          }, 0);
        } else if (response.status === "error") {
          toastMessage("error", response.error);
        }
      })
      .catch((err) => toastMessage("error", err));
  };

  const scrollToBottom = () => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
    setUnreadCount(0);
    setIsAtBottom(true);
  };
  const { ref: chatContianerUI, width: chatContainerUIWidth } =
    useResizeObserver();
  return (
    <div className="overflow-hidden pb-20" ref={chatContianerUI}>
      <div
        ref={chatRef}
        onScroll={(e) => {
          const { scrollTop, scrollHeight, clientHeight } = e.target;
          const atBottom = scrollTop + clientHeight >= scrollHeight - 50;
          setIsAtBottom(atBottom);
          if (atBottom) setUnreadCount(0);
        }}
        className="flex-1 relative top-[0px] flex flex-col items-center"
        style={{ width: chatContainerUIWidth }}
      >
        {messages ? (
          <ChatMessageList
            messages={messages}
            chatUIWidth={chatUIWidth}
            isAdmin={isAdmin}
            onImageClick={handleImageClick}
          />
        ) : (
          <div className="flex items-center justify-center">
            <CircularLoading />
          </div>
        )}

        {unreadCount > 0 && (
          <Button
            color="light"
            pill
            size="sm"
            className="absolute bottom-24 right-5 shadow-md bg-lime-50"
            onClick={scrollToBottom}
          >
            <ArrowDownwardIcon fontSize="small" />
            <span className="ml-1 text-xs">({unreadCount})</span>
          </Button>
        )}

        <ChatInput
          newMessage={newMessage}
          setNewMessage={setNewMessage}
          sendMessage={sendMessage}
          file={file}
          setFile={setFile}
          chatUIWidth={chatContainerUIWidth}
        />

        <Lightbox
          open={lightboxOpen}
          close={() => setLightboxOpen(false)}
          slides={lightboxSlides}
          index={lightboxIndex}
          onIndexChange={(idx) => setLightboxIndex(idx ?? 0)}
        />
      </div>
    </div>
  );
};

export default ChatContainer;
