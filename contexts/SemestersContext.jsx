import { createContext, useContext, useState } from "react";
import { GET } from "../utils/request";
import { useUserContext } from "./UserContext";

const semestersContext = createContext();
export const useSemestersContext = () => useContext(semestersContext);
export const SemestersContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [semesters, setSemesters] = useState(null);

  const getSemesters = () => {
    GET({ url: "/academy/semesters" }).then((response) => {
      if (response.status == "success") {
        setSemesters(response.semesters);
      }
    });
  };

  // useEffect(() => {
  //   if (user) {
  //     getSemesters();
  //   }
  //   else{
  //   }
  // }, [user]);

  return (
    <semestersContext.Provider value={{ semesters, getSemesters }}>
      {children}
    </semestersContext.Provider>
  );
};
