import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";




const sectionsContext = createContext()
export const useSectionsContext = () => useContext(sectionsContext)
export const SectionsContextProvider = ({ children }) => {
    const { user } = useUserContext()
    const [sections, setSections] = useState('')

    const getSections = async () => {
        let response = await GET({ url: '/academy/sections' })
        if (response.status == 'success') {
            setSections(() => response.sections)
        }
    }

    // useEffect(() => {
    //     if (user) {
    //         getSections()
    //     }
    // }, [user])

    return (
        <sectionsContext.Provider value=
            {{ sections, setSections, getSections }}
        >
            {children}
        </sectionsContext.Provider>
    )
}