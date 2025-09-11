import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../utils/request";
import { useUserContext } from "./UserContext";

const termsContext = createContext();
export const useTermsContext = () => useContext(termsContext);
export const TermsContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [terms, setTerms] = useState(null);

  const getTerms = () => {
    GET({ url: "/academy/terms" }).then((response) => {
      if (response.status == "success") {
        setTerms(response.terms);
      }
    });
  };

  // useEffect(() => {
  //   if (user) {
  //     getTerms();
  //   }
  //   else{
  //   }
  // }, [user]);

  return (
    <termsContext.Provider value={{ terms, setTerms }}>
      {children}
    </termsContext.Provider>
  );
};
