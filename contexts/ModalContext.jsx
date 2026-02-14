import { createContext, useContext, useState } from "react";

const ModalContext = createContext();
export const useModalContext = () => useContext(ModalContext);
export const ModalContextProvider = ({ children }) => {
  const [ModalStatus, setModalStatus] = useState({
    isOpen: false,
    content: "",
    onClose: "",
    title: "",
  });

  return (
    <ModalContext.Provider value={{ ModalStatus, setModalStatus }}>
      {children}
    </ModalContext.Provider>
  );
};
