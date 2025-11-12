import { Send, WifiZero } from "lucide-react";
import { useState, useRef, useLayoutEffect } from "react";
import useResizeObserver from "use-resize-observer";
import { AIChatContext } from "../../contexts/ai/AIChatContext";
import { ChatAction } from "../../src/reducer/reducer";
import { submitRequest } from "../../utils/submitRequest";
import HistorySideBar from "./components/HistorySideBar";
import { useContext } from "react";
import AIChatContextProvider from "../../contexts/ai/AIChatContext";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { w3cwebsocket } from 'websocket';
import { useDispatch, useSelector } from "react-redux";
import { Dot } from "lucide-react";

let WS_ENDPOINT = import.meta.env.VITE_APP_WS_ENDPOINT;


export default function AIChat() {
  const { ref: chatUI, width: chatUIWidth } = useResizeObserver();
  const [newMessage, setNewMessage] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  document.title = "AI - SchoolMummy";

  const { FetchRoomName, SendChatData, ws, connectWS, connectStatus } =
    useContext(AIChatContext);

  const [roomName, setRoomName] = useState("");
  // Fetch room name once on mount
  const establishAndSend = (room_name) => {
    connectWS(room_name);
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
    ws.current=null
    dispatch(ChatAction.SetQuestionData({ data: null, loading: false }));
  }, []);

  useEffect(() => {
    if (
      ws?.current ||
      (ws?.current?.readyState == 1 && newMessage && roomName)
    ) {
      SendChatData(newMessage);
      // setNewMessage("");

      if (roomName) navigate(`/c/${roomName}`);
    }
  }, [ws.current, roomName, newMessage]);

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
          establishAndSend(res?.room_name);
        }
      },
      onError: (response) => {
        console.error("Failed to fetch room name", response.err);
        toastMessage("error", "Could not get room name from server");
      },
    });
  };

  return (
    <div>
      <section className="h-screen overflow-hidden pt-16 -mt-16" ref={chatUI}>
        <div className="md:p-2 p-2 fixed z-10" style={{ width: chatUIWidth }}>
          <>
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold">
                <img
                  src="/images/wordmark.png"
                  className="w-32"
                  alt="AI Chat"
                />
              </div>
              <HistorySideBar />
            </div>

            <div className="flex flex-col items-center justify-center h-screen px-4">
              <div className="text-center mb-8">
                <h1 className="text-2xl font-semibold mb-2">
                  What do you want to know?
                </h1>
                <p className="text-sm text-gray-400">
                  Ask me anything and I’ll help you explore ideas, explain, or
                  write.
                </p>
              </div>

              <form
                className="flex items-center w-full md:max-w-3xl gap-2 group p-2 shadow-sm bg-transparent  rounded-full border border-gray-200"
                onSubmit={handleSendMessage}
              >
                <input
                  type="text"
                  placeholder="Send a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1 rounded-xl bg-transparent text-sm placeholder-gray-400 outline-none pl-2 "
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="flex h-10 w-10 items-center justify-center cursor-pointer disabled:cursor-auto rounded-full bg-teal-600 text-white shadow-md transition hover:opacity-90 disabled:opacity-50"
                >
                  <Send className="h-5 w-5" />
                </button>
              </form>
            </div>
          </>
        </div>
      </section>
    </div>
  );
}
