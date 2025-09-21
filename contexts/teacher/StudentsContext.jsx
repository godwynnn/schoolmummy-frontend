import { createContext, useContext, useEffect, useState } from "react";
// import { useSchoolProfilesContext } from "./SchoolProfilesContext";

const StudentsContext = createContext();
export const UseStudentsContext = () => useContext(StudentsContext);
export const StudentsContextProvider = ({ children }) => {
  const [students, setStudents] = useState(null);
  // const { schools } = useSchoolProfilesContext();

  // useEffect(() => {
  //   if (schools) {
  //     let students = [];
  //     for (let i = 0; i < schools.length; i++) {
  //       for (let c = 0; c < schools[i].campuses.length; c++) {
  //         for (let s = 0; s < schools[i].campuses[c].students.length; s++) {
  //           students.push(schools[i].campuses[c].students[s]);
  //         }
  //       }
  //     }
  //     setStudents(()=>students)
  //   }
  // }, [schools]);

  return (
    <StudentsContext.Provider value={{ students, setStudents }}>
      {children}
    </StudentsContext.Provider>
  );
};
