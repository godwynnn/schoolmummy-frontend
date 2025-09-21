import { createContext, useContext, useEffect, useState } from "react";
// import { useSchoolProfilesContext } from "./SchoolProfilesContext";

const CampusesContext = createContext();
export const UseCampusesContext = () => useContext(CampusesContext);
export const CampusesContextProvider = ({ children }) => {
  const [campuses, setCampuses] = useState(null);
  // const { schools } = useSchoolProfilesContext();

  // useEffect(() => {
  //   if (schools) {
  //     let campuses = [];
  //     for (let i = 0; i < schools.length; i++) {
  //       for (let c = 0; c < schools[i].campuses.length; c++) {
  //         campuses.push(schools[i].campuses[c]);
  //       }
  //     }

  //     setCampuses(() => campuses);
  //   }
  // }, [schools]);

  return (
    <CampusesContext.Provider value={{ campuses, setCampuses }}>
      {children}
    </CampusesContext.Provider>
  );
};
