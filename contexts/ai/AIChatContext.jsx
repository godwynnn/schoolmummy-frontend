import { createContext, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { w3cwebsocket } from 'websocket';
import { ChatAction } from "../../src/reducer/reducer";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";


let ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;
let WS_ENDPOINT = import.meta.env.VITE_APP_WS_ENDPOINT;

export const AIChatContext = createContext();

export default function AIChatContextProvider({ children }) {
    const [roomName, setRoomName] = useState('')
    const ws = useRef(null)
    const [startChatting, setStartChatting] = useState(false)
    const [chatMessage, setChatMessage] = useState({})
    const [chatHistory, setChatHistory] = useState(false)
    const dispatch = useDispatch()
    const chatData = useSelector((state) => state.chatreducer)
    const [connectStatus,setConnectStatus]=useState(false)



    const FetchRoomName = async () => {
        const res = await submitRequest({
            url: '/ai/room-name',
            method: 'GET',
        })

        if (res.status === 'success') {
            setRoomName(res.room_name)
        }

    }

    useEffect(() => {
        if (roomName) {
            ws.current = new w3cwebsocket(`${WS_ENDPOINT}${roomName}/`)

            ws.current.onopen = (event) => {
                setConnectStatus(true)
                console.log('connected')
                
            }
            ws.current.onmessage = (event) => {

                const message = JSON.parse(event.data)

                // console.log(message)

                if (message.type === 'chat_message') {
                    dispatch(ChatAction.SetQuestionData({ 'data': message, type: message.type, 'loading': false }))

                    setChatMessage(message)
                    // setStartChatting(true)

                } else {
                    dispatch(ChatAction.SetQuestionData({ 'data': message, type: message.type, 'loading': false }))

                    setChatMessage(message)

                }
            }
            ws.current.onerror = (event) => {
                toastMessage('error','An error occured')
            };
            ws.current.onclose = (event) => {
                toastMessage('error','Connection lost')
            };
        }

    }, [roomName])




    // console.log(roomName)
    const SendChatData = (e, newMessage) => {
        e.preventDefault()
        ws.current.send(
            JSON.stringify({
                'message': newMessage,
                'room_name': roomName


            })
        )

    }


    return (
        <AIChatContext.Provider value={{
            FetchRoomName, setRoomName, roomName,
            SendChatData, startChatting, chatMessage, setStartChatting, ws, setChatHistory,connectStatus
        }}>
            {children}
        </AIChatContext.Provider>
    )
}
