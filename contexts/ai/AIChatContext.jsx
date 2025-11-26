import CryptoJS from "crypto-js";
import { createContext, useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from 'react-router-dom';
import { w3cwebsocket } from "websocket";
import { ChatAction } from "../../src/reducer/reducer";
import toastMessage from "../../utils/toast";
import { useTokenContext } from "../TokenContext";
import { useUserContext } from "../UserContext";

let WS_ENDPOINT = import.meta.env.VITE_APP_WS_ENDPOINT;
let ENCRYPT_SECRET_KEY = import.meta.env.VITE_APP_ENCRYPT_SECRET_KEY;
export const AIChatContext = createContext();

export default function AIChatContextProvider({ children }) {
  const [roomName, setRoomName] = useState(null);
  const ws = useRef(null);
  const [chatMessage, setChatMessage] = useState({});
  const [connectStatus, setConnectStatus] = useState(false);
  const [attempting, setAttempting] = useState(false); // to prevent multiple retries
  const [tryAgain,setTryAgain]=useState(false)
  const dispatch = useDispatch();
  const { RoomId } = useParams();
  const { user } = useUserContext()
  const { token } = useTokenContext()
  const [chats, setChats] = useState(null);



  const encryptText = (text, secretKey) => {
    return CryptoJS.AES.encrypt(text, secretKey).toString();
  };


  useEffect(() => {
    console.log(encryptText(user?.id, ENCRYPT_SECRET_KEY))
  }, [])




  // Fetch room name from backend
  // const FetchRoomName = async () => {
  //   try {
  //     const res = await submitRequest({
  //       url: "/ai/room-name",
  //       method: "GET",
  //     });
  //     if (res.status === "success" && res?.room_name) {
  //       setRoomName(res.room_name);
  //     }
  //   } catch (err) {
  //     console.error("Failed to fetch room name", err);
  //     toastMessage("error", "Could not get room name from server");
  //   }
  // };







  // Send Data to websocket

  const SendChatData = (newMessage, room_name) => {
    // if ( ws.current.readyState !== 1 && !newMessage) return;
    ws.current.send(
      JSON.stringify({
        message: newMessage,
        chat_id: room_name,
      })
    );
  };

  // Connect WebSocket safely
 // reconnect settings
let reconnectTimer = null;
let reconnectDelay = 1500;  // 1.5 seconds initial delay
const maxDelay = 10000;     // cap at 10 seconds

const connectWS = (roomName = null) => {
  // do not create a new socket if one already exists
  if (ws.current && ws.current.readyState === 1) return;

  // clear previous reconnect timer
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }

  console.log("Connecting WS…");

  ws.current = new w3cwebsocket(`${WS_ENDPOINT}${user?.id}/`);

  ws.current.onopen = () => {
    console.log("WS connected");
    setConnectStatus(true);
    setAttempting(false);

    // reset backoff
    reconnectDelay = 1500;

    // if you want to send room join
    // if (roomName) SendChatData(null, roomName);
  };

  ws.current.onmessage = (event) => {
    const message = JSON.parse(event.data);

    if (message.status === "success") {
      dispatch(
        ChatAction.SetQuestionData({
          loading: false,
          data: message,
          type: "chat_message",
        })
      );
      setChatMessage(message);
    } else {
      dispatch(
        ChatAction.SetQuestionData({
          loading: false,
          data: { type: "chat_message", sender: "system" },
       
        })
      );
      toastMessage("error", message.message);
      
      setTryAgain(true);
    }
  };

  ws.current.onerror = () => {
    console.error("WS error, closing socket");
    ws.current.close(); // triggers onclose → reconnect
  };

  ws.current.onclose = () => {
    console.warn("WS closed");

    setConnectStatus(false);
    setAttempting(false);

    // auto reconnect
    console.log(`Reconnecting in ${reconnectDelay / 1000}s…`);

    reconnectTimer = setTimeout(() => {
      // exponential backoff
      reconnectDelay = Math.min(reconnectDelay * 1.5, maxDelay);
      connectWS(roomName);
    }, reconnectDelay);
  };
};

  useEffect(() => {
    if (user) connectWS()
  }, [user])





  return (
    <AIChatContext.Provider
      value={{
        // FetchRoomName,
        roomName,
        setRoomName,
        SendChatData,
        chatMessage,
        ws,
        connectStatus,
        connectWS,
        chats, setChats,
        tryAgain,setTryAgain
      }}
    >
      {children}
    </AIChatContext.Provider>
  );
}
