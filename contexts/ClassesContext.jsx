import { createContext, useContext, useEffect, useState } from "react";
import { useUserContext } from "./UserContext";
import { GET } from "../utils/request";

const ClassesContext = createContext();
export const UseClassesContext = () => useContext(ClassesContext);
export const ClassesContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [classes, setClasses] = useState("");

  const getClasses = async () => {
    
    GET({ url: "/academy/classes" }).then((response)=>{
      
      if (response.status == "success") {
        setClasses(() => response.classes);
      }
    })
  };

  // useEffect(() => {
  //   if (user) {
  //     getClasses();
  //   }
  // }, [user]);

  return (
    <ClassesContext.Provider value={{ classes,getClasses, setClasses }}>
      {children}
    </ClassesContext.Provider>
  );
};
