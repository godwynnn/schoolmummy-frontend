import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { submitRequest } from "../../utils/submitRequest";
import { useUserContext } from "../UserContext";

const StudentSchoolsContext = createContext();
export const useStudentSchoolsContext = () => useContext(StudentSchoolsContext);
export const StudentSchoolsContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [schoolProfiles, setStudentSchoolProfiles] = useState(null);

  const getStudentSchools = async () => {
    submitRequest({
      url: "/student/schools",
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setStudentSchoolProfiles(() => res.profiles);
        }
      },
      onError:(res)=>{
        toast.success('Error')
        setStudentSchoolProfiles([])}
    });
  };

  useEffect(() => {
    if (user) {
      getStudentSchools();
    }
  }, [user]);

  return (
    <StudentSchoolsContext.Provider value={{ schoolProfiles}}>
      {children}
    </StudentSchoolsContext.Provider>
  );
};
