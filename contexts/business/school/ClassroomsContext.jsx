import { createContext, useContext, useEffect, useState } from "react";
import { submitRequest } from "../../../utils/submitRequest";
import { useUserContext } from "../../UserContext";

const ClassroomContext = createContext();
export const useClassroomContext = () => useContext(ClassroomContext);
export const ClassroomContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [classrooms, setClassrooms] = useState(null);
  const [schoolClassroomProfiles, setSchoolClassroomProfiles] = useState(null);

  const getClassrooms = async () => {
    if (user) {
      submitRequest({
        url: "/classroom/classrooms",
        method: "GET",
        onSuccess: (response) => {
          if (response.status == "success") {
            setClassrooms(() => response.e_classrooms);
            setSchoolClassroomProfiles(() => response.school_class_profiles);
          } else {
            setClassrooms(() => []);
            setSchoolClassroomProfiles(() => []);
          }
        },
        onError: (err) => {
          setClassrooms(() => []);
          setSchoolClassroomProfiles(() => []);
        },
      });
    }
  };

  useEffect(() => {
    if (user) {
      getClassrooms();
    }
  }, [user]);

  return (
    <ClassroomContext.Provider
      value={{
        classrooms,
        setClassrooms,
        schoolClassroomProfiles,
        getClassrooms,
      }}
    >
      {children}
    </ClassroomContext.Provider>
  );
};
