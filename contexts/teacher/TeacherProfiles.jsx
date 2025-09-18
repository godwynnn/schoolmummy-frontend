import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";

const TeacherProfilesContext = createContext();
export const useTeacherProfilesContext = () =>
  useContext(TeacherProfilesContext);
export const TeacherProfilesContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [teacherProfiles, setTeacherProfiles] = useState(null);
  const [reloadTeacherProfiles, setReloadTeacherProfiles] = useState(false);
  const getTeacherProfiles = async () => {
        if (user) {

    GET({ url: "/teacher/profiles" }).then((response) => {
      if (response.status == "success") {
        setTeacherProfiles(() => response.profiles);
      }
    })
  }
  };

  // useEffect(() => {
  //   if (user) {
  //     getTeacherProfiles();
  //   }
  // }, [reloadTeacherProfiles]);

  return (
    <TeacherProfilesContext.Provider
      value={{ teacherProfiles, setTeacherProfiles, getTeacherProfiles }}
    >
      {children}
    </TeacherProfilesContext.Provider>
  );
};
