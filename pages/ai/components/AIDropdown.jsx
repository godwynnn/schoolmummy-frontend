import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { motion } from "framer-motion";
import { Edit3, Send } from "lucide-react";
import { useContext, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import { AIChatContext } from "../../../contexts/ai/AIChatContext";
import { ChatAction } from "../../../src/reducer/reducer";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";
import { MiniChatMessages } from "./MiniChatMessages";

export default function AIDropdown() {
  const [newMessage, setNewMessage] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    roomName,
    setRoomName,
    FetchRoomName,
    SendChatData,
    ws,
    connectWS,
    connectStatus,
    chats,
    setChats,
  } = useContext(AIChatContext);
  const chatData = useSelector((state) => state.chatreducer);
  const messages = chatData.data || []; // Destructure with a default empty object for safety
  const chatEndRef = useRef(null);
  const [input, setInput] = useState("");
  const roomRef = useRef(null);

  // const [roomName, setRoomName] = useState(null);
  const params = useParams();

  // Fetch room name once on mount

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // useEffect(() => {
  //   if (params?.RoomId) setRoomName(params.RoomId);
  // }, [params.RoomId]);

  // Handle sending messages
  const handleSendMessage = (e) => {
    e.preventDefault();
    dispatch(ChatAction.SetQuestionData({ data: null, loading: false }));
    const res = submitRequest({
      url: "/ai/room-name",
      method: "POST",
      data: { title: newMessage },
      onSuccess: (res) => {
        if (res.status === "success" && res?.id) {
          // setRoomName(() => res?.room_name);
          SendChatData(newMessage, res?.id);
          //  setNewChat(false)
          dispatch(
            ChatAction.SetQuestionData({
              loading: true,
              data: {
                message: newMessage,
                type: "chat_message",
                sender: "user",
              },
            }),
          );

          setRoomName(res?.id);
          setChats((prev) => [...prev, res]);
          setNewMessage("");

          // navigate(`/c/${res?.room_name}`, { state: { new_chat: true,title:newMessage,RoomId:res?.room_name } });

          // establishAndSend(res?.room_name);
        }
      },
      onError: (response) => {
        console.error("Failed to fetch room name", response.err);
        toastMessage("error", "Could not get room name from server");
      },
    });
  };

  const handleSend = (e) => {
    e.preventDefault();
    // HistoryRef.current = false;

    // // Simulate AI response
    // setTimeout(() => {
    //   setMessages(prev => [
    //     ...prev,
    //     { sender: "ai", text: "Got it! Let me think about that..." },
    //   ]);
    // }, 800);

    ws.current.send(
      JSON.stringify({
        message: input,
        chat_id: params.RoomId,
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

  const { ref: chatUI, width: chatUIWidth } = useResizeObserver();

  return (
    <div>
      <Popover className={""}>
        <PopoverButton className="cursor-pointer hover:text-gray-900 rounded-md text-sm flex items-center justify-items-center outline-0">
          <div className="">
            <img
              className="md:w-7 md:h-7 h-7 w-7 border-gray-100"
              src="/images/favicon.png"
              alt="AI"
            />
          </div>
        </PopoverButton>
        <PopoverPanel
          transition
          ref={chatUI}
          className="overflow-y-auto h-[80vh]
          hide-scrollbar
          pt-9
          
          bg-white border-glow absolute z-10 w-[300px] shadow-xl drop-shadow-2xl flex-col mt-2 rounded-3xl flex right-5 transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
        >
          {({ close }) => (
            <div className=" relative h-full">
              <section className=" h-full flex flex-col">
                {!roomName ? (
                  <>
                    <div className="md:p-2 p-2 h-full flex flex-col items-center justify-center gap-5">
                      <img
                        className="md:w-28 md:h-28 w-28 h-28 border-gray-100 animate-pulse"
                        src="/images/logo.png"
                        alt="AI"
                      />
                      <p className="text-xs text-gray-600 text-center self-center animate-typing  place-self-center justify-self-center ">
                        Ask me anything and I'll help you explore ideas,
                        explain, or write.
                      </p>
                    </div>
                    <div className="fixed bottom-0 w-full p-2">
                      <form
                        className="flex items-center w-full gap-2 group p-2 py-3 shadow-2xl bg-transparent  rounded-3xl border border-gray-200 relative"
                        onSubmit={(e) => handleSendMessage(e)}
                      >
                        <textarea
                          // hide the native resize handle
                          className="flex-1 rounded-xl bg-transparent text-sm placeholder-gray-400 outline-none pl-2 resize-none overflow-hidden"
                          rows={1}
                          // limit to 350 words
                          onChange={(e) => {
                            let val = e.target.value;
                            const words = val
                              .trim()
                              .split(/\s+/)
                              .filter(Boolean);
                            if (words.length > 350) {
                              val = words.slice(0, 350).join(" ");
                            }
                            setNewMessage(val);

                            const lineHeight = 24;
                            const maxHeight = 5 * lineHeight;
                            if (!val.trim()) {
                              e.target.style.height = `${lineHeight}px`;
                              e.target.style.overflowY = "hidden";
                            } else {
                              e.target.style.height = "auto";
                              e.target.style.height =
                                Math.min(e.target.scrollHeight, maxHeight) +
                                "px";
                              e.target.style.overflowY =
                                e.target.scrollHeight > maxHeight
                                  ? "auto"
                                  : "hidden";
                            }
                          }}
                          ref={(el) => {
                            if (!el) return;
                            const lineHeight = 24;
                            const maxHeight = 5 * lineHeight; // max ~5 lines
                            // ensure native resize is disabled as well
                            el.style.resize = "none";
                            if (!el.value) {
                              el.style.height = `${lineHeight}px`;
                              el.style.overflowY = "hidden";
                            } else {
                              el.style.overflowY =
                                el.scrollHeight > maxHeight ? "auto" : "hidden";
                              el.style.height =
                                Math.min(el.scrollHeight, maxHeight) + "px";
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                              handleSendMessage(e);
                            }
                          }}
                          onInput={(e) => {
                            const el = e.target;
                            const lineHeight = 24;
                            const maxHeight = 5 * lineHeight;
                            if (!el.value.trim()) {
                              el.style.height = `${lineHeight}px`;
                              el.style.overflowY = "hidden";
                            } else {
                              el.style.height = "auto";
                              el.style.height =
                                Math.min(el.scrollHeight, maxHeight) + "px";
                              el.style.overflowY =
                                el.scrollHeight > maxHeight ? "auto" : "hidden";
                            }
                          }}
                          placeholder="Send a message..."
                          value={newMessage}
                        />
                        <button
                          type="submit"
                          disabled={!newMessage.trim()}
                          className="flex h-10 w-10 fixed right-3 bottom-3 items-center justify-center cursor-pointer disabled:cursor-auto rounded-full bg-sky-600 text-white shadow-md transition hover:opacity-90 disabled:opacity-50"
                        >
                          <Send className="h-5 w-5" />
                        </button>
                      </form>
                    </div>
                  </>
                ) : (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      onClick={() => setRoomName(null)}
                      className="fixed left-2 top-2 bg-gray-200 hover:bg-gray-600 hover:text-white p-2 rounded-2xl cursor-pointer"
                    >
                      <Edit3 size={12} />
                    </motion.div>

                    <MiniChatMessages
                      messages={messages}
                      chatData={chatData}
                      RoomId={roomName}
                    />

                    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[100%] px-4 z-10">
                      <form
                        className="flex   items-center w-full gap-2 group p-2  rounded-full bg-white border border-gray-200"
                        onSubmit={(e) => handleSend(e)}
                      >
                        <input
                          type="text"
                          placeholder="Send a message..."
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleSend(e)}
                          className="flex-1   rounded-xl bg-transparent text-sm placeholder-gray-400 outline-none pl-2 "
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
                  </>
                )}
              </section>
            </div>
          )}
        </PopoverPanel>
      </Popover>
    </div>
  );
}
