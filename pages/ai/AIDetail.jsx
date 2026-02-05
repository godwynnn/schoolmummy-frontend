import { motion } from "framer-motion";
import { Dot, RefreshCw, Send } from "lucide-react";
import { useContext, useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import { AIChatContext } from "../../contexts/ai/AIChatContext";
import { ChatAction } from "../../src/reducer/reducer";
import { submitRequest } from "../../utils/submitRequest";
import HistorySideBar from "./components/HistorySideBar";

export function ChatMessages({ messages, chatData, RoomId }) {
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

  const ResendPrompt = () => {
    const sent_by_user = messages.filter((val) => {
      return val.sender === "user";
    });
    const msg = sent_by_user[sent_by_user.length - 1];
    ws.current.send(
      JSON.stringify({
        message: msg?.message,
        chat_id: RoomId,
      }),
    );
    dispatch(
      ChatAction.SetQuestionData({
        loading: true,
        data: { type: "chat_message", sender: "system" },
      }),
    );
  };

  return (
    <>
      {messages.map((msg, index) => {
        return (
          <div
            key={index}
            className={`flex ${
              msg?.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`px-4 py-2 rounded-2xl text-gray-800
                      ${
                        msg?.sender === "user"
                          ? "bg-[#f3f4f6] w-[75%] md:w-[60%] max-w-[85%] "
                          : msg?.sender === "ai"
                            ? "bg-white"
                            : "bg-none"
                      }`}
            >
              {msg?.sender === "user" ? (
                // Always show user messages
                <Markdown>{msg?.message}</Markdown>
              ) : // AI messages: show loader while loading, then AI text
              chatData.loading && index === messages.length - 1 ? (
                <div className="flex items-center justify-start min-h-[40px]">
                  <Dot className="animate-pulse" size={90} color="black" />
                </div>
              ) : (
                <>
                  <Markdown>{msg?.message}</Markdown>
                </>
              )}
            </motion.div>
          </div>
        );
      })}

      {/* ⬇️ SHOW TRY AGAIN AFTER USER MESSAGE IF AI DID NOT RESPOND */}
      {!chatData.loading &&
        ["user", "system"].includes(messages[messages.length - 1]?.sender) && (
          <div
            onClick={() => ResendPrompt()}
            className="w-[30%] flex p-1 border border-red-600 text-red-600 justify-center 
        items-center hover:bg-red-600 hover:text-white rounded-xl gap-2 cursor-pointer"
          >
            <RefreshCw size={20} /> Try again
          </div>
        )}
    </>
  );
}

function AIDetail() {
  const chatData = useSelector((state) => state.chatreducer);
  const location = useLocation();
  const messages = chatData.data || []; // Destructure with a default empty object for safety
  // console.log(messages)
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);
  const dispatch = useDispatch();
  const HistoryRef = useRef(true);
  const { state } = location; // Destructure the state object
  const { RoomId } = useParams();
  const navigate = useNavigate();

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

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // console.log(state)
    if (state?.new_chat) return;
    dispatch(ChatAction.SetQuestionData({ data: null, loading: true }));
    const res = submitRequest({
      url: `/ai/room-chats/${RoomId}`,
      method: "GET",
      onSuccess: (res) => {
        // console.log('CHAT Data', res)
        dispatch(
          ChatAction.SetQuestionData({
            loading: false,
            data: res.data,
            type: "chat_message",
            loading: false,
          }),
        );
      },
    });
  }, [RoomId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    navigate(location.pathname, { replace: true, state: { new_chat: false } });
    // connectWS()
  }, []);

  const handleSend = (e) => {
    HistoryRef.current = false;

    // // Simulate AI response
    // setTimeout(() => {
    //   setMessages(prev => [
    //     ...prev,
    //     { sender: "ai", text: "Got it! Let me think about that..." },
    //   ]);
    // }, 800);

    e.preventDefault();

    ws.current.send(
      JSON.stringify({
        message: input,
        chat_id: RoomId,
      }),
    );
    dispatch(
      ChatAction.SetQuestionData({
        loading: true,
        data: { message: input, type: "chat_message", sender: "user" },
      }),
    );

    dispatch(
      ChatAction.SetQuestionData({
        loading: true,
        data: { type: "chat_message", sender: "system" },
      }),
    );

    setInput("");
  };

  const { ref, width: chatUIWidth } = useResizeObserver();

  return (
    <div
      className="flex flex-col  relative h-screen w-full xl:px-20 bg-white"
      ref={ref}
    >
      <div className="flex-1  p-4 pb-[10%] space-y-3 relative">
        <div className="flex top-0 left-0 items-center justify-between ">
          <div className="text-lg font-semibold">
            <img src="/images/wordmark.png" className="w-32" />
          </div>
          <HistorySideBar />
        </div>

        <ChatMessages messages={messages} chatData={chatData} RoomId={RoomId} />
        <div ref={chatEndRef} />
      </div>

      <div className="flex fixed bottom-0 p-2" style={{ width: chatUIWidth }}>
        <form
          className="flex items-center w-full gap-2 group p-2 shadow-sm  rounded-full bg-white border border-gray-200"
          onSubmit={handleSend}
        >
          <input
            type="text"
            placeholder="Send a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend(e)}
            className="flex-1 rounded-xl bg-transparent text-sm placeholder-gray-400 outline-none pl-2 "
          />
          <button
            type="submit"
            // onClick={(e) => handleSend(e)}

            disabled={!input?.trim()}
            className="flex h-10 w-10 items-center justify-center cursor-pointer disabled:cursor-auto rounded-full bg-sky-600 text-white shadow-md transition hover:opacity-90 disabled:opacity-50"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default AIDetail;
