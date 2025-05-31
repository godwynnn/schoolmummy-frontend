import { useContext, createContext, useState, useEffect } from "react";

const ThemeContext = createContext();
export const  useThemeContext = () => useContext(ThemeContext);
const ThemeContextProvider = ({ children }) => {
  const [theme, setTheme] = useState(1);

  useEffect(()=>{
    if(theme > 20){
      setTheme(()=>1)
    }
  },[theme])
  
  return (
    <ThemeContext.Provider
      value=
        {{theme,
        setTheme,}}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContextProvider;
