import CryptoJS from "crypto-js";
import { createContext, useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from 'react-router-dom';
import { w3cwebsocket } from "websocket";
import { ChatAction } from "../../src/reducer/reducer";
import { useUserContext } from "../UserContext";

let WS_ENDPOINT = import.meta.env.VITE_APP_WS_ENDPOINT;
let ENCRYPT_SECRET_KEY=import.meta.env.VITE_APP_ENCRYPT_SECRET_KEY;
export const AIChatContext = createContext();

export default function AIChatContextProvider({ children }) {
  const [roomName, setRoomName] = useState(null);
  const ws = useRef(null);
  const [chatMessage, setChatMessage] = useState({});
  const [connectStatus, setConnectStatus] = useState(false);
  const [attempting, setAttempting] = useState(false); // to prevent multiple retries
  const dispatch = useDispatch();
  const { RoomId } = useParams();
  const { user } = useUserContext()
  const [chats, setChats] = useState(null);



  const encryptText = (text, secretKey) => {
  return CryptoJS.AES.encrypt(text, secretKey).toString();
};


useEffect(()=>{
  console.log(encryptText(user?.id,ENCRYPT_SECRET_KEY))
},[])

  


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
  const connectWS = (roomName = null) => {

    if (ws.current) return; // Already connected
    // if (ws.current) {
    //   ws.current.close();
    // }


    ws.current = new w3cwebsocket(`${WS_ENDPOINT}${user?.id}/`);

    ws.current.onopen = () => {

      setConnectStatus(true);
      setAttempting(false);
      console.log("WS connected");

      // if (roomName !== null && ws?.current?.readyState === 1) {
      //   console.log(roomName)

      //   SendChatData(null, roomName);
      // }

    };



    ws.current.onmessage = (event) => {
      const message = JSON.parse(event.data);
      // console.log(message)


      dispatch(
        ChatAction.SetQuestionData({
          loading: false,
          data: message,
          type: 'chat_message',
          loading: false,
        })
      );
      setChatMessage(message);



    };


    ws.current.onclose = () => {
      setConnectStatus(false);
      setAttempting(false);
      console.warn("WS closed, retrying in 2s...");

    };
  };

  useEffect(()=>{
    if(user) connectWS()
  },[user])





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
        chats, setChats
      }}
    >
      {children}
    </AIChatContext.Provider>
  );
}
