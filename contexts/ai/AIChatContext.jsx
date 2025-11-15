import { createContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { w3cwebsocket } from "websocket";
import { ChatAction } from "../../src/reducer/reducer";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import { useParams } from 'react-router-dom';

let WS_ENDPOINT = import.meta.env.VITE_APP_WS_ENDPOINT;

export const AIChatContext = createContext();

export default function AIChatContextProvider({ children }) {
  const [roomName, setRoomName] = useState(null);
  const ws = useRef(null);
  const [chatMessage, setChatMessage] = useState({});
  const [connectStatus, setConnectStatus] = useState(false);
  const [attempting, setAttempting] = useState(false); // to prevent multiple retries
  const dispatch = useDispatch();
  const { id } = useParams();




  const SendChatData = (newMessage, room_name) => {
    // if ( ws.current.readyState !== 1 && !newMessage) return;
    ws.current.send(
      JSON.stringify({
        message: newMessage,
        chat_id: room_name,
      })
    );
  };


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





  // Connect WebSocket safely
  const connectWS = (roomName = null) => {

    if (ws.current) return; // Already connected
    // if (ws.current) {
    //   ws.current.close();
    // }


    ws.current = new w3cwebsocket(`${WS_ENDPOINT}${1000}/`);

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
        connectWS
      }}
    >
      {children}
    </AIChatContext.Provider>
  );
}
