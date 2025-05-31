import React, { createContext, useContext, useState, useEffect } from "react";
import { get_authenticated_user } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import { GET } from "../utils/request";

const UserContext = createContext();
export const useUserContext = () => useContext(UserContext);
export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // useEffect(() => {
  //   try {
  //     setUser(() => JSON.parse(localStorage.getItem("user")) || false);
  //   } catch (error) {}
  // }, []);

  // useEffect(() => {
  //   if (!user) {
  //     try {
  //       const storedUser = JSON.parse(localStorage.getItem("user")) || false;
  //       setUser(() => storedUser);
  //     } catch (error) {
  //       localStorage.clear();
  //       setUser("");
  //       window.location = '/'
  //     }
  //   }
  //   localStorage.setItem("user", JSON.stringify(user));
  // }, [user]);

  useEffect(() => {
     GET({ url: "/auth/user" }).then((response) => {
        if (response.status == "success") {
          setUser(response.data)
        }
        else{
          setUser('')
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
