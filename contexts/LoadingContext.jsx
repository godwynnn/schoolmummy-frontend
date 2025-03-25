import { useContext, createContext, useState } from "react";

const LoadingContext = createContext();
export const  UseLoadingContext = () => useContext(LoadingContext);
const LoadingContextProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  return (
    <LoadingContext.Provider
      value=
        {{isLoading,
        setIsLoading,}}
      
    >
      {children}
    </LoadingContext.Provider>
  );
};

export default LoadingContextProvider;
