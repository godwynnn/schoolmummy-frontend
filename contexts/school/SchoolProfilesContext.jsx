import { createContext, useContext, useEffect, useState } from "react";
import { submitRequest } from "../../utils/submitRequest";
import { useUserContext } from "../UserContext";

const SchoolProfilesContext = createContext();
export const useSchoolProfilesContext = () => useContext(SchoolProfilesContext);
export const SchoolProfilesContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [schoolProfiles, setSchoolProfiles] = useState(null);

  const getSchoolProfiles = async () => {
    if (user) {
      submitRequest({
        url: "/academy/school-profiles",
        method: "GET",
        onSuccess: (response) => {
          if (response.status == "success")
            setSchoolProfiles(() => response.profiles);
          else setSchoolProfiles([]);
        },
        onError: (err) => {
          setSchoolProfiles([]);
        },
      });
      // GET({ url: "/academy/school-profiles" })
      //   .then((response) => {
      //     if (response.status == "success") {
      //       setSchoolProfiles(() => response.profiles);
      //     } else setSchoolProfiles([]);
      //   })
      //   .catch((error) => {
      //     setSchoolProfiles([]);
      //   });
    }
  };

  useEffect(() => {
    if (user) {
      getSchoolProfiles();
    }
  }, [user]);

  return (
    <SchoolProfilesContext.Provider
      value={{ schoolProfiles, setSchoolProfiles, getSchoolProfiles }}
    >
      {children}
    </SchoolProfilesContext.Provider>
  );
};
