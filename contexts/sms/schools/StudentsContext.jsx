import { createContext, useContext, useEffect, useState } from "react";
import { useSchoolsContext } from "./SchoolsContext";

const StudentsContext = createContext();
export const UseStudentsContext = () => useContext(StudentsContext);
export const StudentsContextProvider = ({ children }) => {
  const [studentsProfiles, setStudentsProfiles] = useState(null);
  const { schools } = useSchoolsContext();
  
  useEffect(() => {
    if (schools) {
      let profiles = [];
      for (let i = 0; i < schools.length; i++) {
            profiles.push(...schools[i]?.school?.student_school_profiles);        
      }
      setStudentsProfiles(()=>profiles)
    }
  }, [schools]);

  return (
    <StudentsContext.Provider value={{ studentsProfiles, setStudentsProfiles }}>
      {children}
    </StudentsContext.Provider>
  );
};
