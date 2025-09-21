import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";




const SchoolsContext = createContext()
export const useSchoolProfilesContext = () => useContext(SchoolsContext)
export const SchoolProfilesContextProvider = ({ children }) => {
    const { user } = useUserContext()
    const [schools, setSchools] = useState(null)

    const getSchools = async () => {
        GET({ url: '/academy/schools' }).then((response)=>{

            if (response.status == 'success') {
                setSchools(() => response.profiles)
            }
        })
    }

    // useEffect(() => {
    //     if (user) {
    //         getSchools()
    //     }
    // }, [user])

    return (
        <SchoolsContext.Provider value=
            {{ schools,getSchools, setSchools }}
        >
            {children}
        </SchoolsContext.Provider>
    )
}