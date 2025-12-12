import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";

const TeacherSchoolProfilesContext = createContext();
export const useTeacherSchoolProfilesContext = () =>
  useContext(TeacherSchoolProfilesContext);
export const TeacherSchoolProfilesContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [teacherSchoolProfiles, setTeacherSchoolProfiles] = useState(null);

  const getTeacherSchoolProfiles = async () => {
    GET({ url: "/teacher/school-profiles" }).then((response) => {
      if (response.status == "success") {
        setTeacherSchoolProfiles(() => response.profiles);
      }
    });
  };

  useEffect(() => {
    if (user) {
      getTeacherSchoolProfiles();
    }
  }, [user]);

  return (
    <TeacherSchoolProfilesContext.Provider
      value={{ teacherSchoolProfiles, setTeacherSchoolProfiles }}
    >
      {children}
    </TeacherSchoolProfilesContext.Provider>
  );
};
