import { createContext, useContext, useState } from "react";

const TokenContext = createContext();
export const useTokenContext = () => useContext(TokenContext);
export const TokenContextProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  console.log(token)
  // useEffect(() => {
  //   GET({ url: "/auth/token" }).then((response) => {
  //     if (response.status == "success") {
  //       setToken(()=>response.tokens);
  //     } else {
  //       setToken("");
  //     }
  //   });
  //   // localStorage.setItem("token", JSON.stringify(token));
  // }, []);

  return (
    <TokenContext.Provider value={{ token, setToken }}>
      {children}
    </TokenContext.Provider>
  );
};
