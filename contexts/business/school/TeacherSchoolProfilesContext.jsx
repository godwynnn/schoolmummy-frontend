import { createContext, useContext, useEffect, useState } from "react";
import { useSchoolsContext } from "./SchoolsContext";

const teacherSchoolContext = createContext();
export const useTeacherSchoolProfilesContext = () =>
  useContext(teacherSchoolContext);
export const TeachersContextProvider = ({ children }) => {
  const [teacherSchools, setTeacherSchools] = useState(null);
  const { schools } = useSchoolsContext();
  useEffect(() => {
    if (schools) {
      let teacherSchools = [];
      for (let i = 0; i < schools.length; i++) {
        if (schools[i].teacherProfiles?.length) {
          teacherSchools.push(...schools[i].teacherProfiles);
        }
      }
      setTeacherSchools(() => teacherSchools);
    }
  }, [schools]);

  return (
    <teacherSchoolContext.Provider
      value={{ teacherSchools, setTeacherSchools }}
    >
      {children}
    </teacherSchoolContext.Provider>
  );
};
