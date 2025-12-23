import { createContext, useContext, useEffect, useState } from "react";
import { submitRequest } from "../../../utils/submitRequest";
import { useUserContext } from "../../UserContext";

const SchoolsContext = createContext();
export const useSchoolsContext = () => useContext(SchoolsContext);
export const SchoolsContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [schools, setSchools] = useState(null);

  const getSchools = async () => {
    if (user) {
      submitRequest({
        url: "/academy/school-profiles",
        method: "GET",
        onSuccess: (response) => {
          if (response.status == "success"){
            console.log(response.profiles)
            setSchools(() => response.profiles);
          }
          else setSchools([]);
        },
        onError: (err) => {
          setSchools([]);
        },
      });
    }
  };

  useEffect(() => {
    if (user) {
      getSchools();
    }
  }, [user]);

  return (
    <SchoolsContext.Provider
      value={{ schools, setSchools, getSchools }}
    >
      {children}
    </SchoolsContext.Provider>
  );
};
