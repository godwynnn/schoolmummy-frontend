import { createContext, useContext, useEffect, useState } from "react";
import { useSchoolProfilesContext } from "./SchoolProfilesContext";

const CampusesContext = createContext();
export const UseCampusesContext = () => useContext(CampusesContext);
export const CampusesContextProvider = ({ children }) => {
  const [campuses, setCampuses] = useState(null);
  const { schoolProfiles } = useSchoolProfilesContext();

  useEffect(() => {
    if (schoolProfiles) {
      let campuses = [];
      for (let i = 0; i < schoolProfiles.length; i++) {
        for (let c = 0; c < schoolProfiles[i].campuses.length; c++) {
          campuses.push(schoolProfiles[i].campuses[c]);
        }
      }

      setCampuses(() => campuses);
    }
  }, [schoolProfiles]);

  return (
    <CampusesContext.Provider value={{ campuses, setCampuses }}>
      {children}
    </CampusesContext.Provider>
  );
};
