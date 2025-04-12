import React, { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { get_authenticated_user } from '../utils/auth';


const UserContext = createContext();
export const UseUserContext = () => useContext(UserContext)
export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || false);

  useEffect(() => {
    if (!user) {
      const storedUser = JSON.parse(localStorage.getItem("user")) || false;
      if (storedUser) {
        setUser(() => storedUser)
      }
      else {
        get_authenticated_user().then((user) => {
          if(user) {
            setUser(() => user)            
            localStorage.setItem("user", JSON.stringify(user));
          }
        });
      }
    }


  }, [user])


  return (
    <UserContext.Provider value={{ user, setUser }} >
      {children}
    </UserContext.Provider>
  );
}

