import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../utils/request";
import { useUserContext } from "./UserContext";

const SubjectsContext = createContext();
export const useSubjectsContext = () => useContext(SubjectsContext);
export const SubjectsContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [subjects, setSubjects] = useState("");

  const getSubjects = async () => {
    GET({ url: "/academy/subjects" }).then((response) => {
      if (response.status == "success") {
        setSubjects(() => response.subjects);
      }
    });
  };

  // useEffect(() => {
  //   if (user) {
  //     getSubjects();
  //   }
  // }, [user]);

  return (
    <SubjectsContext.Provider value={{ subjects, getSubjects, setSubjects }}>
      {children}
    </SubjectsContext.Provider>
  );
};
