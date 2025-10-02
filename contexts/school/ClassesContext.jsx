import { createContext, useContext, useState } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";




const ClassesContext = createContext()
export const UseClassesContext = () => useContext(ClassesContext)
export const ClassesContextProvider = ({ children }) => {
    const { user } = useUserContext()
    const [classes, setClasses] = useState('')

    const getClasses = async () => {
        let response = await GET({ url: '/academy/classes' })
        if (response.status == 'success') {
            setClasses(() => response.classes)
        }
    }

    // useEffect(() => {
    //     if (user) {
    //         getClasses()
    //     }
    // }, [user])

    return (
        <ClassesContext.Provider value=
            {{ classes, setClasses }}
        >
            {children}
        </ClassesContext.Provider>
    )
}