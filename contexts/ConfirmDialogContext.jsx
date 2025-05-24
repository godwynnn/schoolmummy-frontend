import { createContext, useContext, useState } from "react";

const ConfirmContext = createContext()
export const useConfirmContext = () => useContext(ConfirmContext)
export const ConfirmContextProvider = ({ children }) => {

  const [confirmStatus, setConfirmStatus] = useState({
    isOpen:false,
    message:'',
    onAccept:'',
    title:''
  })
  return (
    <ConfirmContext.Provider value=
     {{confirmStatus, setConfirmStatus}}
    >
      {children}
    </ConfirmContext.Provider>
  )
}