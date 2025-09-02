import { Avatar, Button, TextInput } from "flowbite-react";
import React, { useEffect, useRef, useState } from "react";
import {
  Send as SendIcon,
  AttachFile as AttachFileIcon,
  Close as CloseIcon,
  ArrowDownward as ArrowDownwardIcon,
} from "@mui/icons-material";
import useResizeObserver from "use-resize-observer";
function Chat() {
  // === 20 sample messages with grouping ===
  const initial = [
    {
      id: 1,
      sender: "Alice",
      text: "Hi everyone 👋",
      time: "09:00 AM",
      avatar: "https://i.pravatar.cc/100?img=1",
    },
    {
      id: 2,
      sender: "Alice",
      text: "Excited for today’s class?",
      time: "09:01 AM",
    },
    {
      id: 3,
      sender: "Bob",
      text: "Yeah! Let’s go 🚀",
      time: "09:02 AM",
      avatar: "https://i.pravatar.cc/100?img=3",
    },
    {
      id: 4,
      sender: "Bob",
      text: "I reviewed last week’s notes.",
      time: "09:03 AM",
    },
    {
      id: 5,
      sender: "Teacher",
      text: "Good morning class!",
      time: "09:04 AM",
      avatar: "https://i.pravatar.cc/100?img=5",
    },
    {
      id: 6,
      sender: "Teacher",
      text: "Today we’ll cover React Components.",
      time: "09:05 AM",
    },
    {
      id: 7,
      sender: "Alice",
      text: "Cool, I had some doubts on props.",
      time: "09:06 AM",
    },
    {
      id: 8,
      sender: "Teacher",
      text: "We’ll clear that today 👍",
      time: "09:07 AM",
    },
    {
      id: 9,
      sender: "You",
      text: "I brought some notes to share.",
      time: "09:08 AM",
      avatar: "https://i.pravatar.cc/100?img=8",
    },
    {
      id: 10,
      sender: "You",
      file: "react-cheatsheet.pdf",
      fileType: "file",
      fileUrl: "#",
      time: "09:08 AM",
    },
    { id: 11, sender: "Bob", text: "Nice, thanks!", time: "09:09 AM" },
    {
      id: 12,
      sender: "Alice",
      text: "Uploading my practice screenshot…",
      time: "09:10 AM",
    },
    {
      id: 13,
      sender: "Alice",
      file: "practice-ui.png",
      fileType: "image",
      fileUrl: "https://via.placeholder.com/150",
      time: "09:11 AM",
    },
    {
      id: 14,
      sender: "Teacher",
      text: "Great work Alice 👏",
      time: "09:12 AM",
    },
    {
      id: 15,
      sender: "Teacher",
      text: "Let’s discuss JSX next.",
      time: "09:13 AM",
    },
    {
      id: 16,
      sender: "Bob",
      text: "JSX looks like HTML inside JS, right?",
      time: "09:14 AM",
    },
    {
      id: 17,
      sender: "Teacher",
      text: "Exactly, but it compiles to React.createElement().",
      time: "09:15 AM",
    },
    { id: 18, sender: "You", text: "Ohh makes sense now.", time: "09:16 AM" },
    {
      id: 19,
      sender: "Alice",
      text: "Can we nest components easily?",
      time: "09:17 AM",
    },
    {
      id: 20,
      sender: "Teacher",
      text: "Yes! We’ll do a live example now.",
      time: "09:18 AM",
    },
  ];

  const [messages, setMessages] = useState(initial);
  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);
  const chatRef = useRef(null);
  const fileRef = useRef(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
    setShowScrollBtn(false);
  };

  const send = () => {
    if (!input.trim() && !file) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const newMsg = {
      id: Date.now(),
      sender: "You",
      text: input.trim(),
      time: now,
      avatar: "https://i.pravatar.cc/100?img=8",
    };
    if (file)
      Object.assign(newMsg, {
        file: file.name,
        fileType: file.type.startsWith("image") ? "image" : "file",
        fileUrl: file.url,
      });
    setMessages((prev) => [...prev, newMsg]);
    setInput("");
    setFile(null);
  };

  const {
    ref: chatUI,
    width: chatUIWidth,
  } = useResizeObserver();
  return (
    <div className="h-screen overflow-y-scroll pt-32" ref={chatUI}>
      <div
        ref={chatRef}
        onScroll={(e) => {
          const { scrollTop, scrollHeight, clientHeight } = e.target;
          setShowScrollBtn(scrollHeight - (scrollTop + clientHeight) > 100);
        }}
        className="flex-1 overflow-y-auto p-4 space-y-3"
      >
        {messages.map((msg, i) => {
          const prev = messages[i - 1];
          const isFirst = !prev || prev.sender !== msg.sender;
          const alignRight = msg.sender === "You";

          return (
            <div
              key={msg.id}
              className={`${alignRight ? "justify-end" : "justify-start"} flex`}
            >
              {/* Avatar only for first in group */}
              {isFirst && msg.avatar && !alignRight ? (
                <Avatar
                  img={msg.avatar}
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
                    {msg.sender}
                  </div>
                )}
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
                  {msg.file && (
                    <div className="mt-2">
                      {msg.fileType === "image" ? (
                        <img
                          src={msg.fileUrl}
                          alt={msg.file}
                          className="rounded-lg max-h-40 border"
                        />
                      ) : (
                        <a
                          href={msg.fileUrl || "#"}
                          download
                          className="text-sm underline"
                        >
                          📎 {msg.file}
                        </a>
                      )}
                    </div>
                  )}
                </div>
                <div
                  className={`text-xs text-gray-400 mt-1 ${
                    alignRight ? "text-right" : "text-left"
                  }`}
                >
                  {msg.time}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating "scroll to bottom" button */}
      {showScrollBtn && (
        <Button
          color="light"
          pill
          size="sm"
          className="absolute bottom-20 right-5 shadow-md"
          onClick={scrollToBottom}
        >
          <ArrowDownwardIcon fontSize="small" />
        </Button>
      )}

      {/* Input */}
      <div className="border-t bg-white p-3 flex flex-col gap-2 fixed bottom-0"
      style={{width:chatUIWidth}}>
        {file && (
          <div className="flex items-center gap-2 border rounded-lg p-2 bg-gray-50">
            {file.type.startsWith("image") ? (
              <img
                src={file.url}
                alt="preview"
                className="h-16 rounded border"
              />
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
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f)
                setFile({
                  name: f.name,
                  type: f.type,
                  url: URL.createObjectURL(f),
                });
            }}
          />
          <Button
            color="gray"
            size="sm"
            onClick={() => fileRef.current?.click()}
          >
            <AttachFileIcon fontSize="small" />
          </Button>
          <TextInput
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message…"
            onKeyDown={(e) =>
              e.key === "Enter" && !e.shiftKey
                ? (e.preventDefault(), send())
                : null
            }
            className="flex-1"
          />
          <Button onClick={send} gradientDuoTone="cyanToBlue">
            <SendIcon fontSize="small" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Chat;
