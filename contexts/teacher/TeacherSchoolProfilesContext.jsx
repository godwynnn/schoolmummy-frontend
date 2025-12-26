import { createContext, useContext, useEffect, useState } from "react";
import { submitRequest } from "../../utils/submitRequest";
import { useUserContext } from "../UserContext";

const TeacherSchoolProfilesContext = createContext();
export const useTeacherSchoolProfilesContext = () =>
  useContext(TeacherSchoolProfilesContext);
export const TeacherSchoolProfilesContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [teacherSchoolProfiles, setTeacherSchoolProfiles] = useState(null);
  const getTeacherSchoolProfiles = async () => {
    if (user) {
      submitRequest({
        url: "/teacher/school-profiles",
        method: "GET",
        onSuccess: (res) => {
          if (res.status == "success") {
            setTeacherSchoolProfiles(() => res.profiles);
          }
        },
      });
    }
  };

  useEffect(() => {
    getTeacherSchoolProfiles();
  }, [user]);

  return (
    <TeacherSchoolProfilesContext.Provider
      value={{
        teacherSchoolProfiles,
        setTeacherSchoolProfiles,
        getTeacherSchoolProfiles,
      }}
    >
      {children}
    </TeacherSchoolProfilesContext.Provider>
  );
};
