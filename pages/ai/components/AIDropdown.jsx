import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { Send } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import { AIChatContext } from "../../../contexts/ai/AIChatContext";
import { ChatAction } from "../../../src/reducer/reducer";
import { submitRequest } from "../../../utils/submitRequest";

export default function AIDropdown() {
  const [newMessage, setNewMessage] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { FetchRoomName, SendChatData, ws, connectWS, connectStatus } =
    useContext(AIChatContext);

  const [roomName, setRoomName] = useState("");
  // Fetch room name once on mount
  const establishAndSend = () => {
    connectWS(roomName);
    dispatch(
      ChatAction.SetQuestionData({
        loading: true,
        data: {
          message: newMessage,
          type: "chat_message",
          sender: "user",
        },
      })
    );
  };
  useEffect(() => {
    // FetchRoomName();
    dispatch(ChatAction.SetQuestionData({ data: null, loading: false }));
  }, []);

  useEffect(() => {
    // FetchRoomName();
    setRoomName(() => "");
    setNewMessage(() => "");
  }, []);

  // useEffect(() => {
  //   if (ws?.current || (ws?.current?.readyState == 1 && newMessage)) {
  //     SendChatData(newMessage);
  //     setNewMessage("");
  //     if (roomName) navigate(`/c/${roomName}`);
  //   }
  // }, [ws.current]);

  // Handle sending messages
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim())
      // if (!newMessage.trim() || !ws.current || ws.current.readyState !== 1)
      return;

    submitRequest({
      url: "/ai/room-name",
      method: "GET",
      onSuccess: (res) => {
        if (res.status === "success" && res?.room_name) {
          setRoomName(() => res?.room_name);
          // establishAndSend();
        }
      },
      onError: (response) => {
        console.error("Failed to fetch room name", response.err);
        toastMessage("error", "Could not get room name from server");
      },
    });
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
          className="overflow-y-auto overflow-hidden bg-white border-glow absolute z-10 w-[300px] shadow-xl drop-shadow-2xl flex-col mt-2 rounded-3xl flex right-5 transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
        >
          {({ close }) => (
            <div>
              <section className="h-[85vh] relative flex flex-col">
                <div className="md:p-2 p-2 h-full flex flex-col items-center justify-center gap-5">
                  <img
                    className="md:w-28 md:h-28 w-28 h-28 border-gray-100 animate-pulse"
                    src="/images/logo.png"
                    alt="AI"
                  />
                  <p className="text-xs text-gray-600 text-center self-center animate-typing  place-self-center justify-self-center ">
                    Ask me anything and I'll help you explore ideas, explain, or
                    write.
                  </p>
                </div>
                <div className="fixed bottom-0 w-full p-2">
                  <form
                    className="flex items-center w-full gap-2 group p-2 py-3 shadow-2xl bg-transparent  rounded-3xl border border-gray-200 relative"
                    onSubmit={handleSendMessage}
                  >
                    <textarea
                      // hide the native resize handle
                      className="flex-1 rounded-xl bg-transparent text-sm placeholder-gray-400 outline-none pl-2 resize-none overflow-hidden"
                      rows={1}
                      // limit to 350 words
                      onChange={(e) => {
                        let val = e.target.value;
                        const words = val.trim().split(/\s+/).filter(Boolean);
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
                            Math.min(e.target.scrollHeight, maxHeight) + "px";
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
                          e.preventDefault();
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
                      className="flex h-10 w-10 fixed right-3 bottom-3 items-center justify-center cursor-pointer disabled:cursor-auto rounded-full bg-teal-600 text-white shadow-md transition hover:opacity-90 disabled:opacity-50"
                    >
                      <Send className="h-5 w-5" />
                    </button>
                  </form>
                </div>
              </section>
            </div>
          )}
        </PopoverPanel>
      </Popover>
    </div>
  );
}
