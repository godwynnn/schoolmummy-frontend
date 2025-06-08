import { createContext, useContext, useState } from "react";

const NavContext = createContext();
export const useNavContext = () => useContext(NavContext);
export const NavContextProvider = ({ children }) => {
  const [navProp, setNavProp] = useState(null);

  return (
    <NavContext.Provider value={{ navProp, setNavProp }}>
      {children}
    </NavContext.Provider>
  );
};
