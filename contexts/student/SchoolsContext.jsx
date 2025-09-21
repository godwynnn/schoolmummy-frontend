import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";




const SchoolsContext = createContext()
export const useSchoolProfilesContext = () => useContext(SchoolsContext)
export const SchoolProfilesContextProvider = ({ children }) => {
    const { user } = useUserContext()
    const [schools, setSchools] = useState(null)

    const getSchools = async () => {
        let response = await GET({ url: '/student/schools' })
        if (response.status == 'success') {
            setSchools(() => response.profiles)
        }
    }

    // useEffect(() => {
    //     if (user) {
    //         getSchools()
    //     }
    // }, [])

    return (
        <SchoolsContext.Provider value=
            {{ schools }}
        >
            {children}
        </SchoolsContext.Provider>
    )
}