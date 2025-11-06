import { createContext, useContext, useState } from "react";
import { GET } from "../../utils/request";
import { submitRequest } from "../../utils/submitRequest";

export const AIChatContext = createContext();

export default function AIChatContextProvider({children}) {
    const [roomName,setRoomName]=useState('')

    const FetchRoomName=async ()=>{
        const res=await submitRequest({
            url:'/ai/',
            method:'GET',
            
        })
        
        if (res.status === 'success'){
            setRoomName(res?.room_name)
        }

    }
    return (
        <AIChatContext.Provider value={{FetchRoomName,setRoomName,roomName}}>
            {children}
        </AIChatContext.Provider>
    )
}
