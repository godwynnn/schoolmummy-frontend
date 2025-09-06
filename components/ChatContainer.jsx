import React, { useState, useEffect, useRef } from "react";
import useResizeObserver from "use-resize-observer";
import { Button } from "flowbite-react";
import { ArrowDownward as ArrowDownwardIcon } from "@mui/icons-material";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { GET, POST } from "../utils/request";
import toastMessage from "../utils/toast";
import ChatMessageList from "./ChatMessageList";
import CircularLoading from "./CircularLoading";
import ChatInput from "./ChatInput";
import { ENDPOINT } from "../utils/env";

const ChatContainer = ({ profile }) => {
  const [messages, setMessages] = useState(null);
  const [file, setFile] = useState(null);
  const [newMessage, setNewMessage] = useState({
    text: "",
    file: "",
    school: profile.school.id,
    campus: profile.campus.id,
    classroom_class: profile.class.id,
    sender: profile.user.id,
  });

  const chatRef = useRef(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isAtBottom, setIsAtBottom] = useState(true);

  const { ref: chatUI, width: chatUIWidth } = useResizeObserver();

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxSlides, setLightboxSlides] = useState([]); // [{ src }...]

  // WeakMap + set to manage blob URLs for local File objects
  const fileBlobMapRef = useRef(new WeakMap()); // map File -> blobUrl
  const createdBlobUrlsRef = useRef(new Set()); // to revoke on unmount

  // Helper: return image src for a message (or null)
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

  // Build slides (image sources) from current messages
  const buildImageSlidesFromMessages = (msgs) => {
    if (!msgs) return [];
    const srcs = msgs.map((m) => getMsgImageSrc(m)).filter(Boolean);
    // dedupe while preserving order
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

  // on image click from child -> open lightbox with correct index
  const handleImageClick = (msg) => {
    const slides = buildImageSlidesFromMessages(messages || []);
    // find index by message reference first (preferred)
    const imageMsgs = (messages || []).filter((m) => !!getMsgImageSrc(m));
    let idx = imageMsgs.findIndex((m) => m === msg);

    // fallback: try to find by src equality
    if (idx === -1) {
      const src = getMsgImageSrc(msg);
      idx = slides.findIndex((s) => s.src === src);
    }

    if (slides.length === 0) return; // nothing to show

    setLightboxSlides(slides);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setLightboxOpen(true);
  };

  // revoke blob URLs when component unmounts
  useEffect(() => {
    return () => {
      createdBlobUrlsRef.current.forEach((b) => {
        try {
          URL.revokeObjectURL(b);
        } catch (_) {}
      });
      createdBlobUrlsRef.current.clear();
    };
  }, []);

  // Poll messages (same as before)
  useEffect(() => {
    if (!profile) return;

    const fetchMessages = () => {
      GET({
        url: "/classroom/classroom-messages",
        params: {
          school_id: profile.school.id,
          campus_id: profile.campus.id,
          classroom_class: profile.class.id,
        },
      }).then((response) => {
        if (response.messages) {
          if (messages && !isAtBottom) {
            setUnreadCount(
              (c) => c + (response.messages.length - messages.length)
            );
          }
          if (messages) {
            if (!messages.length >= response.messages)
              setMessages(() => response.messages);
          } else setMessages(() => response.messages);
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      });
    };

    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, [profile]);

  const sendMessage = () => {
    if (!newMessage.text.trim() && !newMessage.file) return;

    const now = new Date();
    const newMsg = {
      id: Date.now(),
      user: profile.user,
      sender: profile.user,
      text: newMessage.text.trim(),
      file: newMessage.file,
      is_teacher: profile.user.is_teacher,
      is_student: profile.user.is_student,
      date_time_added: now.toISOString(),
    };

    setMessages((prev) => (prev ? [...prev, newMsg] : [newMsg]));
    // POST as before...
    const formData = new FormData();
    Object.entries(newMessage).forEach(([k, v]) => formData.append(k, v));
    setNewMessage({ ...newMessage, text: "", file: "" });
    setFile(null);
    POST({
      url: "/classroom/classroom-messages",
      body: formData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        if (response.status === "success") setMessages(response.messages);
        else if (response.status === "error")
          toastMessage("error", response.error);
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

  return (
    <div className="h-screen" ref={chatUI}>
      <div
        ref={chatRef}
        onScroll={(e) => {
          const { scrollTop, scrollHeight, clientHeight } = e.target;
          const atBottom = scrollTop + clientHeight >= scrollHeight - 50;
          setIsAtBottom(atBottom);
          if (atBottom) setUnreadCount(0);
        }}
        className="flex-1 overflow-y-auto p-4 space-y-3 fixed bottom-16 top-24"
        style={{ width: chatUIWidth }}
      >
        {messages ? (
          <ChatMessageList
            messages={messages}
            profile={profile}
            onImageClick={handleImageClick} // pass handler
          />
        ) : (
          <div className="flex items-center justify-center">
            <CircularLoading />
          </div>
        )}
      </div>

      {unreadCount > 0 && (
        <Button
          color="light"
          pill
          size="sm"
          className="absolute bottom-24 right-5 shadow-md"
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
        chatUIWidth={chatUIWidth}
      />

      {/* Lightbox with next/prev support */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={lightboxSlides}
        index={lightboxIndex}
        // keep container index in sync when user navigates arrows or swipes
        onIndexChange={(idx) => setLightboxIndex(idx ?? 0)}
      />
    </div>
  );
};

export default ChatContainer;
