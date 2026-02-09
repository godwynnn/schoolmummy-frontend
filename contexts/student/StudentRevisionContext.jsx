import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { submitRequest } from "../../utils/submitRequest";
import { useUserContext } from "../UserContext";

const StudentRevisionContext = createContext();
export const useStudentRevisionContext = () => useContext(StudentRevisionContext);

function StudentRevisionContextProvider({children}) {
    const [revisions, setRevisions] = useState([]);
    const [Loading, setLoading] = useState(true);
     const [quota, setQuota] = useState(null);
     const { user } = useUserContext();


     const getRevisions=async ()=>{
        setLoading(true);
        submitRequest({
          url: "/cbt/revision",
          method: "GET",
          onSuccess: (res) => {
            // console.log(res)
            setRevisions(res?.data);
            setQuota(res?.quota);
            setLoading(false);
          },
          onError:(res)=>{
            setLoading(false)
          }
        });
     }

    
  useEffect(() => {
    if (user) {
      getRevisions();
    }
  }, [user]);
    
  return (
    <StudentRevisionContext.Provider
      value={{ revisions, quota, setRevisions, getRevisions,Loading }}
    >
      {children}
    </StudentRevisionContext.Provider>
  )
}

export default StudentRevisionContextProvider