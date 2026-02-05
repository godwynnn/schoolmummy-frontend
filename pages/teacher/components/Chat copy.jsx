import {
  ArrowDownward as ArrowDownwardIcon,
  AttachFile as AttachFileIcon,
  Close as CloseIcon,
  Send as SendIcon,
} from "@mui/icons-material";
import { Avatar, Button, TextInput } from "flowbite-react";
import React, { useEffect, useRef, useState } from "react";
import {
  FaFileExcel,
  FaFilePdf,
  FaFilePowerpoint,
  FaFileWord,
} from "react-icons/fa";
import useResizeObserver from "use-resize-observer";
import CircularLoading from "../../../components/CircularLoading";
import { GET, POST } from "../../../utils/request";
import toastMessage from "../../../utils/toast";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

const Chat = ({ profile }) => {
  const [messages, setMessages] = useState(null);
  const [file, setFile] = useState(null);
  const fileRef = useRef(null);
  const chatRef = useRef(null);

  const [unreadCount, setUnreadCount] = useState(0);
  const [isAtBottom, setIsAtBottom] = useState(true);

  const [newMessage, setNewMessage] = useState({
    text: "",
    file: "",
    school: profile.id,
    campus: profile.campus.id,
    classroom_class: profile.school_class.id,
    sender: profile.user.id,
  });

  // Poll messages
  useEffect(() => {
    if (profile) {
      function fetchMessages() {
        GET({
          url: "/classroom/classroom-messages",
          params: {
            school_id: profile.id,
            campus_id: profile.campus.id,
            classroom_class: profile.school_class.id,
          },
        }).then((response) => {
          if (response.messages) {
            // if new messages arrived
            if (
              messages &&
              response.messages.length > messages.length &&
              !isAtBottom
            ) {
              setUnreadCount(
                (count) => count + (response.messages.length - messages.length),
              );
            }
            setMessages(() => response.messages);
          } else if (response.error) {
            toastMessage("error", response.error);
          }
        });
      }
      fetchMessages();
      const interval = setInterval(fetchMessages, 5000);
      return () => clearInterval(interval);
    }
  }, [profile, messages, isAtBottom]);

  const send = () => {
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
    setMessages((prev) => [...prev, newMsg]);

    const newMessageFormData = new FormData();
    Object.entries(newMessage).forEach(([key, value]) => {
      newMessageFormData.append(key, value);
    });
    setNewMessage((curr) => ({ ...curr, text: "", file: "" }));
    setFile(null);

    POST({
      url: "/classroom/classroom-messages",
      body: newMessageFormData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        if (response.status === "success") {
          setMessages(response.messages);
        } else if (response.status === "error") {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => toastMessage("error", error));
  };

  const scrollToBottom = () => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
    setUnreadCount(0);
    setIsAtBottom(true);
  };

  const renderFilePreview = (msg) => {
    if (!msg.file) return null;
    if (msg.file.match(/\.(jpeg|jpg|png)$/i)) {
      return (
        <img
          src={ENDPOINT + msg.file}
          alt="attachment"
          className="max-w-[200px] rounded-lg cursor-pointer"
        />
      );
    } else if (msg.file.match(/\.pdf$/i)) {
      return (
        <a
          href={ENDPOINT + msg.file}
          download
          className="flex items-center gap-2 text-red-500"
        >
          <FaFilePdf size={20} /> Download PDF
        </a>
      );
    } else if (msg.file.match(/\.docx?$/i)) {
      return (
        <a
          href={ENDPOINT + msg.file}
          download
          className="flex items-center gap-2 text-blue-500"
        >
          <FaFileWord size={20} /> Download Word
        </a>
      );
    } else if (msg.file.match(/\.pptx?$/i)) {
      return (
        <a
          href={ENDPOINT + msg.file}
          download
          className="flex items-center gap-2 text-orange-500"
        >
          <FaFilePowerpoint size={20} /> Download PowerPoint
        </a>
      );
    } else if (msg.file.match(/\.xlsx?$/i)) {
      return (
        <a
          href={ENDPOINT + msg.file}
          download
          className="flex items-center gap-2 text-green-500"
        >
          <FaFileExcel size={20} /> Download Excel
        </a>
      );
    }
    return (
      <a
        href={ENDPOINT + msg.file}
        download
        className="flex items-center gap-2 text-gray-500"
      >
        📎 Download File
      </a>
    );
  };

  const formatDateHeader = (dateStr) => {
    const msgDate = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (msgDate.toDateString() === today.toDateString()) return "Today";
    if (msgDate.toDateString() === yesterday.toDateString()) return "Yesterday";
    return msgDate.toLocaleDateString();
  };

  const { ref: chatUI, width: chatUIWidth } = useResizeObserver();

  return (
    <div className="h-screen overflow-y-auto pt-32" ref={chatUI}>
      <div
        ref={chatRef}
        onScroll={(e) => {
          const { scrollTop, scrollHeight, clientHeight } = e.target;
          const atBottom = scrollTop + clientHeight >= scrollHeight - 50;
          setIsAtBottom(atBottom);
          if (atBottom) setUnreadCount(0);
        }}
        className="flex-1 overflow-y-auto p-4 space-y-3 pb-32"
      >
        {messages != null ? (
          messages.length ? (
            (() => {
              let lastDate = null;
              return messages.map((msg, i) => {
                const prev = messages[i - 1];
                const isFirst = !prev || prev.sender.id !== msg.sender.id;
                const alignRight = msg.sender.id === profile.user.id;

                const msgDate = new Date(msg.date_time_added);
                const msgDateStr = msgDate.toDateString();
                const showDateHeader = lastDate !== msgDateStr;
                lastDate = msgDateStr;

                let bubbleClass = "bg-gray-100 text-gray-900"; // student default
                if (alignRight) bubbleClass = "bg-green-500 text-white";
                else if (msg.is_teacher)
                  bubbleClass = "bg-blue-100 text-gray-900";

                return (
                  <React.Fragment key={msg.id}>
                    {showDateHeader && (
                      <div className="flex justify-center">
                        <span className="text-xs text-gray-500 bg-gray-200 px-3 py-1 rounded-full">
                          {formatDateHeader(msg.date_time_added)}
                        </span>
                      </div>
                    )}
                    <div
                      className={`flex ${
                        alignRight ? "justify-end" : "justify-start"
                      }`}
                    >
                      {isFirst && msg.sender.avatar && !alignRight ? (
                        <Avatar
                          img={ENDPOINT + msg.sender.avatar}
                          rounded
                          size="sm"
                          className="mr-2 mt-1"
                        />
                      ) : (
                        !alignRight && <div className="w-8 mr-2" />
                      )}

                      <div
                        className={`max-w-[75%] flex flex-col ${
                          alignRight ? "items-end" : "items-start"
                        }`}
                      >
                        {isFirst && !alignRight && (
                          <div className="text-xs font-medium text-gray-600 mb-1">
                            {msg.user.first_name} {msg.user.last_name}
                          </div>
                        )}
                        <div className={`${bubbleClass} px-3 py-2 rounded-lg`}>
                          {msg.text && (
                            <div className="whitespace-pre-wrap text-sm">
                              {msg.text}
                            </div>
                          )}
                          {renderFilePreview(msg)}
                        </div>
                        <div
                          className={`text-xs text-gray-400 mt-1 ${
                            alignRight ? "text-right" : "text-left"
                          }`}
                        >
                          {new Date(msg.date_time_added).toLocaleTimeString(
                            [],
                            { hour: "2-digit", minute: "2-digit" },
                          )}
                        </div>
                      </div>
                    </div>
                  </React.Fragment>
                );
              });
            })()
          ) : (
            <div className="flex items-center flex-col">
              <p className="text-center text-black text-xs bg-sky-100 p-3 rounded-lg ">
                No message yet. Be the first to send a message here.
              </p>
            </div>
          )
        ) : (
          <CircularLoading />
        )}
      </div>

      {/* Floating Scroll Button */}
      {unreadCount > 0 && (
        <Button
          color="light"
          pill
          size="sm"
          className="absolute bottom-56 right-5 shadow-md"
          onClick={scrollToBottom}
        >
          <ArrowDownwardIcon fontSize="small" />
          <span className="ml-1 text-xs">({unreadCount})</span>
        </Button>
      )}

      <div
        className="border-t bg-gray-500 p-3 flex flex-col gap-2 fixed bottom-0 shadow-lg"
        style={{ width: chatUIWidth }}
      >
        {file && (
          <div className="flex items-center gap-2 border rounded-lg p-2 bg-gray-50">
            {file.type.startsWith("image") ? (
              <img src={file.url} alt="preview" className="h-16 rounded" />
            ) : (
              <div className="text-sm">📎 {file.name}</div>
            )}
            <Button color="failure" size="xs" onClick={() => setFile(null)}>
              <CloseIcon fontSize="small" />
            </Button>
          </div>
        )}
        <div className="flex items-center gap-2">
          <input
            type="file"
            ref={fileRef}
            className="hidden"
            accept=".png,.jpg,.jpeg,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                setFile({
                  name: f.name,
                  type: f.type,
                  url: URL.createObjectURL(f),
                });
                setNewMessage((curr) => ({ ...curr, file: f }));
              }
            }}
          />
          <Button
            color="white"
            size="sm"
            onClick={() => fileRef.current?.click()}
          >
            <AttachFileIcon fontSize="small" />
          </Button>
          <TextInput
            value={newMessage.text}
            onChange={(e) =>
              setNewMessage((curr) => ({ ...curr, text: e.target.value }))
            }
            placeholder="Type a message…"
            onKeyDown={(e) =>
              e.key === "Enter" && !e.shiftKey
                ? (e.preventDefault(), send())
                : null
            }
            style={{ backgroundColor: "#D1D5DB" }}
            className="flex-1"
          />
          <Button onClick={send} color="white">
            <SendIcon fontSize="small" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
