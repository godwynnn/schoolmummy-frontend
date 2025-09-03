import React, { useState, useEffect, useRef } from "react";
import { Avatar, Button, TextInput } from "flowbite-react";
import {
  Send as SendIcon,
  AttachFile as AttachFileIcon,
  Close as CloseIcon,
  ArrowDownward as ArrowDownwardIcon,
} from "@mui/icons-material";
import useResizeObserver from "use-resize-observer";
import { GET, POST } from "../../../utils/request";
import CircularLoading from "../../../components/CircularLoading";
import toastMessage from "../../../utils/toast";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

const Chat = ({ profile }) => {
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
  const lastMessageRef = useRef(null);
  const fileRef = useRef(null);

  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [autoScroll, setAutoScroll] = useState(true);

  // Polling every 5s
  useEffect(() => {
    if (profile) {
      function fetchMessages() {
        GET({
          url: "/classroom/classroom-messages",
          params: {
            school_id: profile.school.id,
            campus_id: profile.campus.id,
            classroom_class: profile.class.id,
          },
        }).then((response) => {
          const updateMessages = () => {
            const sorted = [...response.messages].sort(
              (a, b) =>
                new Date(a.date_time_added) - new Date(b.date_time_added)
            );
            setMessages((prev) => {
              if (chatRef.current) {
                const { scrollTop, scrollHeight, clientHeight } =
                  chatRef.current;
                const atBottom = scrollHeight - (scrollTop + clientHeight) < 50;

                if (!atBottom && prev && sorted.length > prev.length) {
                  setUnreadCount((c) => c + (sorted.length - prev.length));
                }
              }
              return sorted;
            });
          };
          if (response.messages) {
            if (messages) {
              if (messages.length != response.messages.length) {
                updateMessages();
              }
            } else {
              updateMessages();
            }
          } else if (response.error) toastMessage("error", response.error);
        });
      }

      fetchMessages(); // initial
      const interval = setInterval(fetchMessages, 5000);
      return () => clearInterval(interval);
    }
  }, [profile]);

  // Auto scroll
  useEffect(() => {
    if (messages && messages.length) {
      if (autoScroll && lastMessageRef.current) {
        lastMessageRef.current.scrollIntoView({ behavior: "smooth" });
        setUnreadCount(0);
      }
    }
  }, [messages, autoScroll]);

  const send = () => {
    if (!newMessage.text.trim() && !file) return;

    const newMsg = {
      id: Date.now(),
      user: profile.user,
      sender: profile.user,
      text: newMessage.text.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      date_time_added: new Date().toISOString(),
      avatar: profile.user.avatar || null,
    };

    setMessages((prev) => [...prev, newMsg]);
    setFile(null);

    const formData = new FormData();
    Object.entries(newMessage).forEach(([k, v]) => formData.append(k, v));
    formData.append("file", newMessage.file);

    setNewMessage((c) => ({ ...c, text: "", file: "" }));

    POST({
      url: "/classroom/classroom-messages",
      body: formData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        if (response.status === "success") {
          const sorted = [...response.messages].sort(
            (a, b) => new Date(a.date_time_added) - new Date(b.date_time_added)
          );
          setMessages(sorted);
        } else if (response.status === "error") {
          toastMessage("error", response.error);
        }
      })
      .catch((err) => toastMessage("error", err));
  };

  const scrollToBottom = () => {
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({ behavior: "smooth" });
    }
    setAutoScroll(true);
    setShowScrollBtn(false);
    setUnreadCount(0);
  };

  // Date label formatter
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
          const atBottom = scrollHeight - (scrollTop + clientHeight) < 50;
          setAutoScroll(atBottom);
          setShowScrollBtn(!atBottom);
        }}
        className="flex-1 overflow-y-auto p-4 space-y-3 pb-24"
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
                      ref={i === messages.length - 1 ? lastMessageRef : null}
                    >
                      {/* Avatar */}
                      {isFirst && msg.avatar && !alignRight ? (
                        <Avatar
                          img={ENDPOINT + msg.avatar}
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
                        {/* Sender name */}
                        {isFirst && !alignRight && (
                          <div className="text-xs font-medium text-gray-600 mb-1">
                            {msg.user.first_name} {msg.user.last_name}
                          </div>
                        )}

                        {/* Bubble */}
                        <div
                          className={`${
                            alignRight
                              ? "bg-green-500 text-white"
                              : "bg-gray-100 text-gray-900"
                          } px-3 py-2 rounded-lg`}
                        >
                          {msg.text && (
                            <div className="whitespace-pre-wrap text-sm">
                              {msg.text}
                            </div>
                          )}
                        </div>

                        {/* Time */}
                        <div
                          className={`text-xs text-gray-400 mt-1 ${
                            alignRight ? "text-right" : "text-left"
                          }`}
                        >
                          {msg.time ||
                            new Date(msg.date_time_added).toLocaleTimeString(
                              [],
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              }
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
              <p className="text-center text-black text-xs bg-teal-100 p-3 rounded-lg ">
                No message yet. Be the first to send a message here.
              </p>
            </div>
          )
        ) : (
          <CircularLoading />
        )}
      </div>

      {/* Floating "scroll to bottom" button */}
      {showScrollBtn && (
        <div className="absolute bottom-20 right-5">
          <Button
            color="light"
            pill
            size="sm"
            className="relative shadow-md animate-bounce"
            onClick={scrollToBottom}
          >
            <ArrowDownwardIcon fontSize="small" />
            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </Button>
        </div>
      )}

      {/* Input */}
      <div
        className="border-t bg-gray-500 p-3 flex flex-col gap-2 fixed bottom-0 shadow-lg"
        style={{ width: chatUIWidth }}
      >
        {newMessage.file && (
          <div className="flex items-center gap-2 border rounded-lg p-2 bg-gray-50 w-32">
            {newMessage.type.startsWith("image") ? (
              <img src={newMessage.url} alt="preview" className="h-16 rounded" />
            ) : (
              <div className="text-sm">📎 {newMessage.name}</div>
            )}
            <Button color="failure" size="xs" onClick={() => setFile(null)}>
              <CloseIcon fontSize="small" />
            </Button>
          </div>
        )}
        <div className="flex items-center gap-2">
          {/* <input
            type="file"
            ref={fileRef}
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f)
                setNewMessage((current) => ({
                  ...current,
                  file: f,
                  name: f.name,
                  type: f.type,
                  url: URL.createObjectURL(f),
                }));
            }}
          /> */}
          {/* <Button
            color="white"
            size="sm"
            onClick={() => fileRef.current?.click()}
          >
            <AttachFileIcon fontSize="small" />
          </Button> */}
          <TextInput
            value={newMessage?.text}
            onChange={(e) =>
              setNewMessage((c) => ({ ...c, text: e.target.value }))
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
          <Button onClick={send} color={"white"}>
            <SendIcon fontSize="small" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
