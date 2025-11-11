import { Send } from "lucide-react";
import { useState, useRef, useLayoutEffect } from "react";
import useResizeObserver from "use-resize-observer";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import HistorySideBar from "./components/HistorySideBar";
import { useContext } from "react";
import AIChatContextProvider from "../../contexts/ai/AIChatContext";
import { AIChatContext } from "../../contexts/ai/AIChatContext";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { w3cwebsocket } from 'websocket';
import { useDispatch, useSelector } from "react-redux";
import { ChatAction } from "../../src/reducer/reducer";
import { Dot } from "lucide-react";

let WS_ENDPOINT = import.meta.env.VITE_APP_WS_ENDPOINT;


export default function AIChat() {
  const { ref: chatUI, width: chatUIWidth } = useResizeObserver();
  const [newMessage, setNewMessage] = useState({
    text: "",
  });
  // const ws = useRef(null)
  const navigate = useNavigate()
  const chatData = useSelector((state) => state.chatreducer)
  const dispatch = useDispatch()

  const { FetchRoomName, setRoomName, roomName,
    startChatting, chatMessage, setStartChatting, ws, setChatHistory, connectStatus,connectWS } = useContext(AIChatContext)



  useEffect(() => {
    FetchRoomName()

    // if(roomName != null){
    // setTimeout(
    //     connectWS()
    //   ,5000)
    // }
    
   
  }, [])

  



  useEffect(() => {
    dispatch(ChatAction.SetQuestionData({ data: null, loading: false }))
  }, [])

  const SendChatData = (e, newMessage) => {
    e.preventDefault()
    // setChatHistory(false)
    if (!newMessage.trim() || !ws.current || ws.current.readyState !== 1) return;


    ws.current.send(
      JSON.stringify({
        'message': newMessage,
        'room_name': roomName

      })
    )
    dispatch(ChatAction.SetQuestionData({
      loading: true,
      data: { message: newMessage, type: 'chat_message', sender: 'user' }
    }))

    dispatch(ChatAction.SetQuestionData({
      loading: true,
      data: { type: 'chat_message', sender: 'system' }
    }))
    // navigate(`/c/${roomName}`)
    if (roomName) navigate(`/c/${roomName}`);

  }

  // useLayoutEffect(() => {
  //   if (roomName) {
  //     ws.current = new w3cwebsocket(`${WS_ENDPOINT}${roomName}/?chat_history=${false}`)

  //     ws.current.onopen = () => {
  //       console.log('open')
  //     }
  //     ws.current.onmessage = (event) => {

  //       const message = JSON.parse(event.data)

  //       console.log(message)

  //       if (message.type === 'chat_message') {

  //           navigate(`/c/${roomName}`,{state:{message:message}})

  //       }
  //     }
  //   }

  // }, [roomName])






  const sendMessage = () => {
    if (!newMessage.text.trim() && !newMessage.file) return;

    const now = new Date();
    const newMsg = {
      id: Date.now(),
      user: user,
      sender: user,
      text: newMessage.text.trim(),
      file: newMessage.file,
      is_teacher: user.id == classroom.user.id,
      is_student: user.id == classroom.user.id,
      date_time_added: now.toISOString(),
    };

    // optimistic add locally
    setMessages((prev) => (prev ? [...prev, newMsg] : [newMsg]));

    // Scroll to bottom after YOU send (text or file)
    setTimeout(() => {
      chatRef.current?.scrollTo({
        top: chatRef.current.scrollHeight,
        behavior: "smooth",
      });
      setIsAtBottom(true);
      setUnreadCount(0);
    }, 0);

    const formData = new FormData();
    Object.entries(newMessage).forEach(([k, v]) => formData.append(k, v));
    setNewMessage({ ...newMessage, text: "", file: "" });
    setFile(null);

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
          // update with server canonical list (keep your length-check idea: update when length differs)
          if (messages) {
            const prevLen = Array.isArray(messages) ? messages.length : 0;
            const newLen = Array.isArray(response.messages)
              ? response.messages.length
              : 0;
            if (prevLen !== newLen) setMessages(response.messages);
          } else {
            setMessages(response.messages);
          }

          // after server response ensure we're scrolled to bottom (in case server re-ordered)
          setTimeout(() => {
            chatRef.current?.scrollTo({
              top: chatRef.current.scrollHeight,
              behavior: "smooth",
            });
            setIsAtBottom(true);
            setUnreadCount(0);
          }, 0);
        } else if (response.status === "error") {
          toastMessage("error", response.error);
        }
      })
      .catch((err) => toastMessage("error", err));
  };

  return (
    <div>
      <section className="h-screen overflow-hidden pt-16 -mt-16" ref={chatUI}>
        <>
          <div className="md:p-2 p-2 fixed z-10" style={{ width: chatUIWidth }}>


            {connectStatus ?
              <>
                <div className="flex items-center justify-between ">

                  <div className="text-lg font-semibold">
                    <img src="/images/wordmark.png" className="w-32" />
                  </div>
                  <HistorySideBar />

                </div>


                <div className="flex flex-col items-center justify-center h-screen px-4">
                  {/* Heading */}
                  <div className="text-center mb-8">
                    <h1 className="text-2xl font-semibold mb-2">What do you want to know?</h1>
                    <p className="text-sm text-gray-400">
                      Ask me anything and I’ll help you explore ideas, explain, or
                      write.
                    </p>
                  </div>

                  {/* Input Field */}
                  <form
                    className="flex items-center w-full max-w-xl gap-2 border border-white/10 bg-[#0b1220]/70 p-2 rounded-2xl shadow-lg backdrop-blur-md"
                    onSubmit={(e) => SendChatData(e, newMessage)}
                  >
                    <input
                      type="text"
                      placeholder="Send a message..."
                      value={newMessage.text}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="flex-1 rounded-xl bg-transparent px-4 py-3 text-sm text-white placeholder-gray-400 outline-none focus:ring-0"
                    />
                    <button
                      type="submit"
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#7c5cff] to-[#5ac8fa] text-white shadow-md transition hover:opacity-90"

                    >
                      <Send className="h-5 w-5" />
                    </button>
                  </form>
                </div>
              </>
              :
              <div className="flex flex-col items-center justify-center w-full h-[90vh]">
                <Dot className="animate-pulse" size={400} color="gray" />

              </div>

            }



          </div>
        </>
      </section>
    </div>
  );
}
