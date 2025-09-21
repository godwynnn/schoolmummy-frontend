import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";

const SchoolProfilesContext = createContext();
export const useSchoolProfilesContext = () => useContext(SchoolProfilesContext);
export const SchoolProfilesContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [schoolProfiles, setSchoolProfiles] = useState(null);

  const getSchoolProfiles = async () => {
    if (user) {
      let response = await GET({ url: "/academy/school-profiles" });
      if (response.status == "success") {
        setSchoolProfiles(() => response.profiles);
      }
    }
  };

  useEffect(() => {
      if (user) {
          getSchoolProfiles()
      }
  }, [user])

  return (
    <SchoolProfilesContext.Provider value={{ schoolProfiles, setSchoolProfiles, getSchoolProfiles }}>
      {children}
    </SchoolProfilesContext.Provider>
  );
};
