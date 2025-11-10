import { createContext, useContext, useState, useLayoutEffect, useRef, useEffect } from "react";
import { GET } from "../../utils/request";
import { submitRequest } from "../../utils/submitRequest";
import { w3cwebsocket } from 'websocket';
import { useDispatch,useSelector } from "react-redux";
import { ChatAction } from "../../src/reducer/reducer";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";


let ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;
let WS_ENDPOINT = import.meta.env.VITE_APP_WS_ENDPOINT;

export const AIChatContext = createContext();

export default function AIChatContextProvider({ children }) {
    const [roomName, setRoomName] = useState('')
    const ws = useRef(null)
    const [startChatting,setStartChatting]=useState(false)
    const [chatMessage,setChatMessage]=useState({})
    const [chatHistory,setChatHistory]=useState(false)
    const dispatch=useDispatch()
    const chatData=useSelector((state)=>state.chatreducer)
   


    const FetchRoomName = async () => {
        const res = await submitRequest({
            url:'/ai/room-name',
            method: 'GET',
        })

        if (res.status === 'success') {
            setRoomName(res?.room_name)
        }

    }
    
    useEffect(() => {
        if (roomName) {
            ws.current = new w3cwebsocket(`${WS_ENDPOINT}${roomName}/`)

            ws.current.onopen = (event) => {

                console.log('open')
            }
            ws.current.onmessage = (event) => {

                const message = JSON.parse(event.data)

                // console.log(message)

                if (message.type === 'chat_message') {
                    dispatch(ChatAction.SetQuestionData({'data':message,type:message.type,'loading':false}))

                    setChatMessage(message)
                    // setStartChatting(true)
                
                }else{
                    dispatch(ChatAction.SetQuestionData({'data':message,type:message.type,'loading':false}))

                    setChatMessage(message)

                }
            }
        }

    }, [roomName])



    

    const SendChatData=(e,newMessage)=>{
        e.preventDefault()
         ws.current.send(
            JSON.stringify({
                'message': newMessage,
                'room_name':roomName

  
            })
        )

    }


    return (
        <AIChatContext.Provider value={{ FetchRoomName, setRoomName, roomName,
        SendChatData,startChatting,chatMessage,setStartChatting,ws,setChatHistory }}>
            {children}
        </AIChatContext.Provider>
    )
}
