import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../../utils/request";
import { UseUserContext } from "../UserContext";




const PlanContext = createContext()
export const UsePlanContext = () => useContext(PlanContext)
export const PlanContextProvider = ({ children }) => {
    const { user } = UseUserContext()
    const [plan, setPlan] = useState(null)

    const getPlan = async () => {
        let response = await GET({ url: '/admin/plan' })
        if (response.status == 'success') {
            setPlan(() => response.plan)
        }
    }

    useEffect(() => {
        if (user) {
            getPlan()
        }
    }, [user])

    return (
        <PlanContext.Provider value=
            {{ plan, setPlan }}
        >
            {children}
        </PlanContext.Provider>
    )
}