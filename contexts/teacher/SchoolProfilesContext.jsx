import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";




const SchoolProfilesContext = createContext()
export const useSchoolProfilesContext = () => useContext(SchoolProfilesContext)
export const SchoolProfilesContextProvider = ({ children }) => {
    const { user } = useUserContext()
    const [schoolProfiles, setSchoolProfiles] = useState(null)

    const getSchoolProfiles = async () => {
        let response = await GET({ url: '/teacher/school-profiles' })
        if (response.status == 'success') {
            setSchoolProfiles(() => response.profiles)
        }
    }

    useEffect(() => {
        if (user) {
            getSchoolProfiles()
        }
    }, [user])

    return (
        <SchoolProfilesContext.Provider value=
            {{ schoolProfiles, setSchoolProfiles }}
        >
            {children}
        </SchoolProfilesContext.Provider>
    )
}