import { createContext, useContext, useState } from "react";
import { GET } from "../utils/request";
import { useUserContext } from "./UserContext";

const ClassesContext = createContext();
export const UseClassesContext = () => useContext(ClassesContext);
export const ClassesContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [classes, setClasses] = useState(null);

  const getClasses = async () => {
    
    GET({ url: "/academy/classes" }).then((response)=>{
      
      if (response.status == "success") {
        setClasses(() => response.classes);
      }
    })
  };

  return (
    <ClassesContext.Provider value={{ classes,getClasses, setClasses }}>
      {children}
    </ClassesContext.Provider>
  );
};
