import ClassroomContainer from "./components/AIChatContainer";
import React from "react";
import { useLocation } from 'react-router-dom';
import { formatDateTime } from "../../utils/DateTimeFormat";
import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { AIChatContext } from "../../contexts/ai/AIChatContext";
import { useContext } from "react";
import { ChatAction } from "../../src/reducer/reducer";
import Markdown from 'react-markdown'
import HistorySideBar from "./components/HistorySideBar";
import { Send } from "lucide-react";
import { Dot } from "lucide-react";
import { motion } from "framer-motion";


function AIDetail() {

  const chatData = useSelector((state) => state.chatreducer)
  const location = useLocation();
  const messages = chatData.data || []; // Destructure with a default empty object for safety
  // console.log(messages)
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);
  const dispatch = useDispatch()
  const HistoryRef = useRef(true)

  const { FetchRoomName, setRoomName, roomName, startChatting, chatMessage, setStartChatting, ws, setChatHistory } = useContext(AIChatContext)


  const scrollToBottom=()=>{
    chatEndRef.current?.scrollIntoView({behavior:'smooth'})
  }

  useEffect(()=>{
    scrollToBottom()
  },[messages])

  const handleSend = (e) => {
    HistoryRef.current = false

    // // Simulate AI response
    // setTimeout(() => {
    //   setMessages(prev => [
    //     ...prev,
    //     { sender: "ai", text: "Got it! Let me think about that..." },
    //   ]);
    // }, 800);

    e.preventDefault()


    ws.current.send(
      JSON.stringify({
        'message': input,
        'room_name': roomName

      })
    )
    dispatch(ChatAction.SetQuestionData({
      loading: true,
      data: { message: input, type: 'chat_message', sender: 'user' }
    }))

    dispatch(ChatAction.SetQuestionData({
      loading: true,
      data: { type: 'chat_message', sender: 'system' }
    }))

    setInput("");
  };


  return (
    <div className="flex flex-col  relative h-screen w-full bg-gray-50">

      <div className="flex-1  p-4 pb-[10%] space-y-3 ">
        <div className="flex top-0 left-0 items-center justify-between ">

          <div className="text-lg font-semibold">
            <img src="/images/wordmark.png" className="w-32" />
          </div>
          <HistorySideBar />

        </div>

        {
          messages.map((msg, index) => {

            return (

              msg.type === 'chat_message' ?
                (
                  <div
                    key={index}
                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"
                      }`}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className={`w-[75%] md:w-[60%] max-w-[85%] px-4 py-2 rounded-2xl text-white 
                      ${msg.sender === "user"
                          ? "bg-[#7c5cff] rounded-br-none"
                          : msg.sender === "ai"
                            ? "bg-[#9ca3af] rounded-bl-none"
                            : "bg-none"
                        }`}
                    >
                      {msg.sender === "user" ? (
                        // Always show user messages
                        <Markdown>{msg.message}</Markdown>
                      ) : (
                        // AI messages: show loader while loading, then AI text
                        chatData.loading && index === messages.length - 1 ? (
                          <div className="flex items-center justify-start min-h-[40px]">
                            <Dot className="animate-pulse" size={90} color="black" />
                          </div>
                        ) : (
                          <Markdown>{msg.message}</Markdown>
                        )
                      )}
                    </motion.div>
                  </div>
                )

                :


                msg.message.map((val, idx) => {
                  return (<React.Fragment key={val.id}>


                    <div

                      className={`flex ${"justify-end"}`}
                    >
                      <div
                        className={`w-[100%] md:w-[60%]  px-4 py-2 rounded-2xl text-white 
                      ${"bg-[#7c5cff] rounded-br-none"}`}
                      >
                        <Markdown>
                          {val.prompt}

                        </Markdown>

                      </div>
                    </div>

                    <div

                      className={`flex ${"justify-start"}`}
                    >
                      <div
                        className={`w-[100%] md:w-[60%] px-4 py-2 rounded-2xl text-white
                       ${"bg-[#9ca3af] rounded-bl-none"}`}
                      >
                        <Markdown>
                          {val.message}

                        </Markdown>

                      </div>
                    </div>
                  </React.Fragment>
                  )
                })
            )
          })

        }

        <div ref={chatEndRef} />
      </div>

      <div className="flex fixed bottom-0  w-full md:w-[80%] p-2 border-t border-gray-300 bg-white">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend(e)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#7c5cff]"
        />
        <button
          onClick={(e) => handleSend(e)}
          className="ml-2 cursor-pointer px-4 py-2 bg-[#7c5cff] text-white rounded-lg hover:bg-[#6b50e3] transition-colors"
        >
          <Send />
        </button>
      </div>
    </div>
  );
}

export default AIDetail