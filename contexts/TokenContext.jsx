import { createContext, useContext, useState } from "react";

const TokenContext = createContext();
export const useTokenContext = () => useContext(TokenContext);
export const TokenContextProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  return (
    <TokenContext.Provider value={{ token, setToken }}>
      {children}
    </TokenContext.Provider>
  );
};
