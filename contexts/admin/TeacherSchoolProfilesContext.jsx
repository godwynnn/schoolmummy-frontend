import { createContext, useContext, useEffect, useState } from "react";
import { useSchoolProfilesContext } from "./SchoolProfilesContext";

const teacherSchoolProfileContext = createContext();
export const useTeacherSchoolProfilesContext = () =>
  useContext(teacherSchoolProfileContext);
export const TeachersContextProvider = ({ children }) => {
  const [teacherSchoolProfiles, setTeacherSchoolProfiles] = useState(null);
  const { schoolProfiles } = useSchoolProfilesContext();
  useEffect(() => {
    if (schoolProfiles) {
      let teacherSchoolProfiles = [];
      for (let i = 0; i < schoolProfiles.length; i++) {
        if (schoolProfiles[i].teacherProfiles?.length) {
          teacherSchoolProfiles.push(...schoolProfiles[i].teacherProfiles);
        }
      }
      setTeacherSchoolProfiles(() => teacherSchoolProfiles);
    }
  }, [schoolProfiles]);

  return (
    <teacherSchoolProfileContext.Provider
      value={{ teacherSchoolProfiles, setTeacherSchoolProfiles }}
    >
      {children}
    </teacherSchoolProfileContext.Provider>
  );
};
