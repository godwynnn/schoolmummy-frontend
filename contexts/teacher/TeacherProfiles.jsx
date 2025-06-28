import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";




const TeacherProfilesContext = createContext()
export const useTeacherProfilesContext = () => useContext(TeacherProfilesContext)
export const TeacherProfilesContextProvider = ({ children }) => {
    const { user } = useUserContext()
    const [teacherProfiles, setTeacherProfiles] = useState(null)

    const getTeacherProfiles = async () => {
        let response = await GET({ url: '/teacher/profiles' })
        if (response.status == 'success') {
            setTeacherProfiles(() => response.profiles)
        }
    }

    useEffect(() => {
        if (user ) {
            getTeacherProfiles()
        }
    }, [user])

    return (
        <TeacherProfilesContext.Provider value=
            {{ teacherProfiles, setTeacherProfiles }}
        >
            {children}
        </TeacherProfilesContext.Provider>
    )
}