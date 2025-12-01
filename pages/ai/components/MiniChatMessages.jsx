import { motion } from "framer-motion";
import { Dot } from "lucide-react";
import Markdown from "react-markdown";
import { RefreshCw } from "lucide-react";
import { useDispatch } from "react-redux";
import { useContext } from "react";
import { AIChatContext } from "../../../contexts/ai/AIChatContext";
import { ChatAction } from "../../../src/reducer/reducer";

export function MiniChatMessages({ messages, chatData,RoomId }) {


  console.log(RoomId)
  const dispatch = useDispatch();
    const {
      // FetchRoomName,
      setRoomName,
      roomName,
      startChatting,
      SendChatData,
      connectWS,
      chatMessage,
      setStartChatting,
      ws,
      setChatHistory,
    } = useContext(AIChatContext);
  

  // console.log(messages)
  const ResendPrompt = () => {
      const sent_by_user = messages.filter((val) => {
        return val.sender === 'user'
      })
      const msg = sent_by_user[sent_by_user.length - 1]
      
      ws.current.send(
        JSON.stringify({
          message: msg?.message,
          chat_id: RoomId,
        })
      );
      dispatch(
        ChatAction.SetQuestionData({
          loading: true,
          data: { type: "chat_message", sender: "system" },
        })
      );
  
    }

  return (
    <div className="flex-1 overflow-y-auto hide-scrollbar px-4 pt-4 pb-20 flex flex-col gap-1">
      {messages.map((msg, index) => {
        return (
          <div
            key={index}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`px-4 py-2 rounded-2xl text-gray-800 text-xs
                      ${msg.sender === "user"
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

      {/* ⬇️ SHOW TRY AGAIN AFTER USER MESSAGE IF AI DID NOT RESPOND */}
      {!chatData.loading && ['user', 'system'].includes(messages[messages.length - 1]?.sender) && (
        <div onClick={() => ResendPrompt()} className="w-[40%] flex p-1 border border-red-600 text-red-600 justify-center 
        items-center text-sm hover:bg-red-600 hover:text-white rounded-xl gap-2 cursor-pointer">
          <RefreshCw size={20} /> Try again
        </div>
      )}
    </div>
  );
}
