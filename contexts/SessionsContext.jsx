import { createContext, useContext, useState } from "react";
import { GET } from "../utils/request";
import { useUserContext } from "./UserContext";

const SessionsContext = createContext();
export const useSessionsContext = () => useContext(SessionsContext);
export const SessionsContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [sessions, setSessions] = useState(null);

  const getSessions = async () => {
    GET({ url: "/academy/sessions" }).then((response) => {
      if (response.status == "success") {
        setSessions(() => response.sessions);
      }
    });
  };

  // useEffect(() => {
  //   if (user) {
  //     getSessions();
  //   }
  // }, [user]);

  return (
    <SessionsContext.Provider value={{ sessions, getSessions, setSessions }}>
      {children}
    </SessionsContext.Provider>
  );
};
