import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { submitRequest } from "../utils/submitRequest";
import { useLoadingContext } from "./LoadingContext";

const UserContext = createContext();
export const useUserContext = () => useContext(UserContext);
export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const { setIsLoading } = useLoadingContext();
  
  const getUser = () => {
    submitRequest({
      url: "/auth/user",
      method: "GET",
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          setUser(() => response.data);
        } else {
          setUser(false);
        }
      },
      onError:(res)=>{
        toast.error(res.error || "Couldn't determind user")
        setUser(false)
      }
    });
  };
  useEffect(() => {
    getUser();
    // localStorage.setItem("user", JSON.stringify(user));
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, getUser, }}>
      {children}
    </UserContext.Provider>
  );
};
