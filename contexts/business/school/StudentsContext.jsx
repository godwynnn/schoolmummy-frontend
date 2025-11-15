import { createContext, useContext, useEffect, useState } from "react";
import { useSchoolProfilesContext } from "./SchoolProfilesContext";

const StudentsContext = createContext();
export const UseStudentsContext = () => useContext(StudentsContext);
export const StudentsContextProvider = ({ children }) => {
  const [studentsProfiles, setStudentsProfiles] = useState(null);
  const { schoolProfiles } = useSchoolProfilesContext();
  
  useEffect(() => {
    if (schoolProfiles) {
      let profiles = [];
      for (let i = 0; i < schoolProfiles.length; i++) {
            profiles.push(...schoolProfiles[i]?.school?.students);        
      }
      setStudentsProfiles(()=>profiles)
    }
  }, [schoolProfiles]);

  return (
    <StudentsContext.Provider value={{ studentsProfiles, setStudentsProfiles }}>
      {children}
    </StudentsContext.Provider>
  );
};
