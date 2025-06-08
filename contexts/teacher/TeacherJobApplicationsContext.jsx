import React, { createContext, useContext, useState, useEffect } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";

const TeacherJobApplicationsContext = createContext();
export const UseTeacherJobApplicationsContext = () => useContext(TeacherJobApplicationsContext);
export const TeacherJobApplicationsContextProvider = ({ children }) => {
  const [jobApplications, setJobApplications] = useState(null);
    const { user } = useUserContext()

    const getTeacherApplications = async () => {
        let response = await GET({ url: '/job/applications' })
        if (response.status == 'success') {
            setJobApplications(() => response.Applications)
        }
    }

    useEffect(() => {
        if (user && user.is_teacher) {
            // getTeacherApplications()
        }
    }, [user])


  return (
    <TeacherJobApplicationsContext.Provider value={{ jobApplications, setJobApplications }}>
      {children}
    </TeacherJobApplicationsContext.Provider>
  );
};
