import React, { createContext, useContext, useState, useEffect } from "react";
import { GET } from "../utils/request";

const AnonymousUserContext = createContext();
export const useAnonymousUserContext = () => useContext(AnonymousUserContext);
export const AnonymousUserContextProvider = ({ children }) => {
  const [anonymousUser, setAnonymousUser] = useState(null);
  // useEffect(() => {
  //   try {
  //     setAnonymousUser(() => JSON.parse(localStorage.getItem("anonymoususer")) || false);
  //   } catch (error) {}
  // }, []);

  // useEffect(() => {
  //   if (!anonymoususer) {
  //     try {
  //       const storedAnonymousUser = JSON.parse(localStorage.getItem("anonymoususer")) || false;
  //       setAnonymousUser(() => storedAnonymousUser);
  //     } catch (error) {
  //       localStorage.clear();
  //       setAnonymousUser("");
  //       window.location = '/'
  //     }
  //   }
  //   localStorage.setItem("anonymoususer", JSON.stringify(anonymoususer));
  // }, [anonymoususer]);



  return (
    <AnonymousUserContext.Provider value={{ anonymousUser, setAnonymousUser }}>
      {children}
    </AnonymousUserContext.Provider>
  );
};
