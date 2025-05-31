import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../utils/request";
import { useUserContext } from "./UserContext";

const termsContext = createContext();
export const useTermsContext = () => useContext(termsContext);
export const TermsContextProvider = ({ children }) => {
  const { user } = useUserContext();

  const getTerms = async () => {
    GET({ url: "/academy/terms" }).then((response) => {
      if (response.status == "success") {
        setTerms(response.terms);
      }
    });
  };
  const [terms, setTerms] = useState(null);

  useEffect(() => {
    if (user) {
      getTerms();
    }
  }, []);

  return (
    <termsContext.Provider value={{ terms, setTerms }}>
      {children}
    </termsContext.Provider>
  );
};
