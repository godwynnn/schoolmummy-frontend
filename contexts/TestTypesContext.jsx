import { createContext, useContext, useState } from "react";
import { GET } from "../utils/request";

const TestTypesContext = createContext();
export const UseTestTypesContext = () => useContext(TestTypesContext);
export const TestTypesContextProvider = ({ children }) => {
  const [testTypes, setTestTypes] = useState(null);

  const getTestTypes = async () => {
    
    GET({ url: "/academy/test-types" }).then((response)=>{
      
      if (response.status == "success") {
        setTestTypes(() => response.test_types);
      }
    })
  };

  return (
    <TestTypesContext.Provider value={{ testTypes,getTestTypes, setTestTypes }}>
      {children}
    </TestTypesContext.Provider>
  );
};
