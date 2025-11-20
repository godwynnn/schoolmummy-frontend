import { createContext, useContext, useState } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";

const studentProfileContext = createContext();
export const useStudentProfileContext = () => useContext(studentProfileContext);
export const StudentProfileContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [studentProfile, setStudentProfile] = useState(null);

  const getStudent = async () => {
    let response = await GET({ url: "/student/profile" });
    if (response.status == "success") {
      setStudentProfile(() => response.profile);
    }
  };

  // useEffect(() => {
  //   if (user) {
  //     getStudent();
  //   }
  // }, []);

  return (
    <studentProfileContext.Provider value={{ studentProfile,setStudentProfile, getStudent }}>
      {children}
    </studentProfileContext.Provider>
  );
};
