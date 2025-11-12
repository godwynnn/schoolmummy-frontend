import { createContext, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { w3cwebsocket } from "websocket";
import { ChatAction } from "../../src/reducer/reducer";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";

let WS_ENDPOINT = import.meta.env.VITE_APP_WS_ENDPOINT;

export const AIChatContext = createContext();

export default function AIChatContextProvider({ children }) {
    const [roomName, setRoomName] = useState(null);
    const ws = useRef(null);
    const [chatMessage, setChatMessage] = useState({});
    const [connectStatus, setConnectStatus] = useState(false);
    const [attempting, setAttempting] = useState(false); // to prevent multiple retries
    const dispatch = useDispatch();

  

  // Fetch room name from backend
  const FetchRoomName = async () => {
    try {
      const res = await submitRequest({
        url: "/ai/room-name",
        method: "GET",
      });
      if (res.status === "success" && res?.room_name) {
        setRoomName(res.room_name);
      }
    } catch (err) {
      console.error("Failed to fetch room name", err);
      toastMessage("error", "Could not get room name from server");
    }
  };

  // Connect WebSocket safely
  const connectWS = (roomName) => {
    console.log(roomName)
    if (!roomName || !WS_ENDPOINT) return;
    if (attempting) return; // prevent multiple parallel attempts
    setAttempting(true);

    ws.current = new w3cwebsocket(`${WS_ENDPOINT}${roomName}/`);

    ws.current.onopen = () => {
      setConnectStatus(true);
      setAttempting(false);
      console.log("WS connected");
    };

    // Connect WebSocket safely
    

    // Whenever roomName changes, try to connect
    
   
    // useEffect(() => {
      
    //     if (roomName !== undefined) {
    //         connectWS();
    //     }
    // }, [roomName]);




    
    // Send message utility
    const SendChatData = (e, newMessage) => {
        e.preventDefault();
        if (!ws.current || ws.current.readyState !== 1) return;

        ws.current.send(
            JSON.stringify({
                message: newMessage,
                room_name: roomName,
            })
        );
    };

    ws.current.onclose = () => {
      setConnectStatus(false);
      setAttempting(false);
      console.warn("WS closed, retrying in 2s...");
      setTimeout(() => {
        connectWS();
      }, 2000);
    };
  };



  // const connectWS = () => {
  //       if (!roomName || !WS_ENDPOINT) return;
  //       if (attempting) return; // prevent multiple parallel attempts
  //       setAttempting(true);
  //       console.log(roomName)

  //       if(![undefined,null].includes(roomName)){
  //            ws.current = new w3cwebsocket(`${WS_ENDPOINT}${roomName}/`);

  //       ws.current.onopen = () => {
  //           setConnectStatus(true);
  //           setAttempting(false);
  //           console.log("WS connected");
  //       };

  //       ws.current.onmessage = (event) => {
  //           const message = JSON.parse(event.data);

  //           dispatch(
  //               ChatAction.SetQuestionData({
  //                   data: message,
  //                   type: message.type,
  //                   loading: false,
  //               })
  //           );
  //           setChatMessage(message);
  //       };

  //       ws.current.onerror = () => {
  //           setConnectStatus(false);
  //           setAttempting(false);
  //           console.error("WS error occurred");
  //       };

  //       ws.current.onclose = () => {
  //           setConnectStatus(false);
  //           setAttempting(false);
  //           console.warn("WS closed, retrying in 2s...");
  //           setTimeout(() => {
  //               connectWS();
  //           }, 2000);
  //       };
  //       }

       
  //   };

  // Whenever roomName changes, try to connect
  // useEffect(() => {
  //   if (roomName) {
  //     connectWS();
  //   }
  // }, [roomName]);

  // Send message utility
 
 
 
 
 
 
  const SendChatData = (newMessage) => {
    if (!ws.current || ws.current.readyState !== 1 || !newMessage) return;

    ws.current.send(
      JSON.stringify({
        message: newMessage,
        room_name: roomName,
      })
    );
  };

  return (
    <AIChatContext.Provider
      value={{
        FetchRoomName,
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
