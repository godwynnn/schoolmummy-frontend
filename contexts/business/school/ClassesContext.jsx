import { createContext, useContext, useState } from "react";




const ClassesContext = createContext()
export const UseClassesContext = () => useContext(ClassesContext)
export const ClassesContextProvider = ({ children }) => {
    const [classes, setClasses] = useState('')


    return (
        <ClassesContext.Provider value=
            {{ classes, setClasses }}
        >
            {children}
        </ClassesContext.Provider>
    )
}