import { createContext, useContext, useState } from "react";

const SnackBarContext = createContext()
export const useSnackBarContext = () => useContext(SnackBarContext)
export const SnackBarContextProvider = ({ children }) => {

  const [snackBarContext, setSnackBarContext] = useState({
    isOpen:false,
    message:'',
    onClose:'',
    status:''
  })

  return (
    <SnackBarContext.Provider value=
     {{snackBarContext, setSnackBarContext}}
    >
      {children}
    </SnackBarContext.Provider>
  )
}