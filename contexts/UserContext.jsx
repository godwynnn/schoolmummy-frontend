import React, { createContext, useContext, useState, useEffect } from "react";
import { get_authenticated_user } from "../utils/auth";

const UserContext = createContext();
export const useUserContext = () => useContext(UserContext);
export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || false
  );
  useEffect(() => {
    try {
      setUser(() => JSON.parse(localStorage.getItem("user")) || false);
    } catch (error) {}
  }, []);

  useEffect(() => {
    if (!user) {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user")) || false;
        setUser(() => storedUser);
      } catch (error) {
        localStorage.clear();
        setUser("");
        get_authenticated_user().then((user) => {
          if (user) {
            setUser(() => user);
            localStorage.setItem("user", JSON.stringify(user));
          }
        });
      }
    }
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    get_authenticated_user().then((user) => {
      if (user) {
        setUser(() => user);
        localStorage.setItem("user", JSON.stringify(user));
      }
    });
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};
