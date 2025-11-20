import { motion } from "framer-motion";
import { Dot } from "lucide-react";
import Markdown from "react-markdown";

export function MiniChatMessages({ messages, chatData }) {
  // console.log(messages)
  return (
    <div className="flex-1 overflow-y-auto hide-scrollbar px-4 pt-4 pb-20 flex flex-col gap-1">
      {messages.map((msg, index) => {
        return (
          <div
            key={index}
            className={`flex ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`px-4 py-2 rounded-2xl text-gray-800 text-xs
                      ${
                        msg.sender === "user"
                          ? "bg-[#f3f4f6]  md:max-w-[60%] max-w-[85%] "
                          : msg.sender === "ai"
                          ? "bg-white"
                          : "bg-none"
                      }`}
            >
              {msg.sender === "user" ? (
                // Always show user messages
                <Markdown>{msg.message}</Markdown>
              ) : // AI messages: show loader while loading, then AI text
              chatData.loading && index === messages.length - 1 ? (
                <div className="flex items-center justify-start min-h-[40px]">
                  <Dot className="animate-pulse" size={90} color="black" />
                </div>
              ) : (
                <Markdown>{msg.message}</Markdown>
              )}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
