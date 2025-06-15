import { createContext, useContext, useEffect, useState } from "react";
import { useSchoolsContext } from "./SchoolsContext";

const teacherSchoolProfileContext = createContext();
export const useTeacherSchoolProfilesContext = () =>
  useContext(teacherSchoolProfileContext);
export const TeachersContextProvider = ({ children }) => {
  const [teacherSchoolProfiles, setTeacherSchoolProfiles] = useState(null);
  const { schools } = useSchoolsContext();
  useEffect(() => {
    if (schools) {
      let teacherSchoolProfiles = [];
      for (let i = 0; i < schools.length; i++) {
        if (schools[i].teacherProfiles?.length) {
          teacherSchoolProfiles.push(...schools[i].teacherProfiles);
        }
      }
      setTeacherSchoolProfiles(() => teacherSchoolProfiles);
    }
  }, [schools]);

  return (
    <teacherSchoolProfileContext.Provider
      value={{ teacherSchoolProfiles, setTeacherSchoolProfiles }}
    >
      {children}
    </teacherSchoolProfileContext.Provider>
  );
};
