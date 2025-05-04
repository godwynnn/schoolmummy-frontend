import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../../utils/request";
import { UseUserContext } from "../UserContext";




const SubjectsContext = createContext()
export const useSubjectsContext = () => useContext(SubjectsContext)
export const SubjectsContextProvider = ({ children }) => {
    const { user } = UseUserContext()
    const [subjects, setSubjects] = useState('')

    const getSubjects = async () => {
        let response = await GET({ url: '/academy/subjects' })
        if (response.status == 'success') {
            setSubjects(() => response.subjects)
        }
    }

    useEffect(() => {
        if (user) {
            getSubjects()
        }
    }, [user])

    return (
        <SubjectsContext.Provider value=
            {{ subjects, setSubjects }}
        >
            {children}
        </SubjectsContext.Provider>
    )
}