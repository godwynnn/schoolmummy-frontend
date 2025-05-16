import { createContext, useContext, useEffect, useState } from "react";
import { useSchoolsContext } from "./SchoolsContext";

const TeachersContext = createContext();
export const UseTeachersContext = () => useContext(TeachersContext);
export const TeachersContextProvider = ({ children }) => {
  const [teachers, setTeachers] = useState(null);
  const { schools } = useSchoolsContext();
  useEffect(() => {
    if (schools) {
      let teachers = [];
      for (let i = 0; i < schools.length; i++) {
        teachers.push(...schools[i].teachers);
      }
      setTeachers(() => teachers);
    }
  }, [schools]);

  return (
    <TeachersContext.Provider value={{ teachers, setTeachers }}>
      {children}
    </TeachersContext.Provider>
  );
};
