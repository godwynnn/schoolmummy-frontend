import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../utils/request";

const UserContext = createContext();
export const useUserContext = () => useContext(UserContext);
export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  console.log(user)
  useEffect(() => {
    GET({ url: "/auth/user" }).then((response) => {
      if (response.status == "success") {
        setUser(()=>response.data);
      } else {
        setUser("");
      }
    });
    // localStorage.setItem("user", JSON.stringify(user));
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};
