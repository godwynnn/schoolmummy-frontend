import { createContext, useContext, useEffect, useState } from "react";
import { submitRequest } from "../../../utils/submitRequest";
import { useUserContext } from "../../UserContext";

const ClassroomContext = createContext();
export const useClassroomContext = () => useContext(ClassroomContext);
export const ClassroomContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [classrooms, setClassrooms] = useState(null);
  // console.log(classrooms)

  const getClassrooms = async () => {
    if (user) {
      submitRequest({
        url: "/classroom/classrooms",
        method: "GET",
        onSuccess: (response) => {
          if (response.status == "success") {
            setClassrooms(() => response.classrooms);
          } else {
            setClassrooms(() => []);
          }
        },
        onError: (err) => {
          setClassrooms(() => []);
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
        getClassrooms,
      }}
    >
      {children}
    </ClassroomContext.Provider>
  );
};
