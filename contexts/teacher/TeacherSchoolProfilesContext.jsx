import { createContext, useContext, useEffect, useState } from "react";
import { submitRequest } from "../../utils/submitRequest";
import { useUserContext } from "../UserContext";

const TeacherSchoolProfilesContext = createContext();
export const useTeacherSchoolProfilesContext = () =>
  useContext(TeacherSchoolProfilesContext);
export const TeacherSchoolProfilesContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [schoolProfiles, setTeacherSchoolProfiles] = useState(null);

  const getTeacherSchoolProfiles = async () => {
    submitRequest({
      url: "/teacher/school-profiles",
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setTeacherSchoolProfiles(() => res.profiles);
        }
      },
    });
  };

  useEffect(() => {
    if (user) {
      getTeacherSchoolProfiles();
    }
  }, [user]);

  return (
    <TeacherSchoolProfilesContext.Provider
      value={{ schoolProfiles, setTeacherSchoolProfiles }}
    >
      {children}
    </TeacherSchoolProfilesContext.Provider>
  );
};
