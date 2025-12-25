import { createContext, useContext, useEffect, useState } from "react";
import { submitRequest } from "../../utils/submitRequest";
import { useUserContext } from "../UserContext";

const TeacherClassProfilesContext = createContext();
export const useTeacherClassProfilesContext = () =>
  useContext(TeacherClassProfilesContext);
export const TeacherClassProfilesContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [classProfiles, setTeacherClassProfiles] = useState(null);
  const getTeacherClassProfiles = async () => {
    submitRequest({
      url: "/teacher/class-profiles",
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setTeacherClassProfiles(() => res.profiles);
        } else setTeacherClassProfiles(false);
      },
    });
  };

  useEffect(() => {
    if (user) {
      getTeacherClassProfiles();
    }
  }, [user]);

  return (
    <TeacherClassProfilesContext.Provider
      value={{ classProfiles, setTeacherClassProfiles }}
    >
      {children}
    </TeacherClassProfilesContext.Provider>
  );
};
