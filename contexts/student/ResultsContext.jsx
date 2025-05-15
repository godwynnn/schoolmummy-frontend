import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";

const resultsContext = createContext();
export const useResultsContext = () => useContext(resultsContext);
export const ResultsContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [results, setResults] = useState(null);

  const getResults = async () => {
    let response = await GET({ url: "/student/results" });
    if (response.status == "success") {
        console.log(response.results)
      setResults(() => response.results);
    }
  };

  useEffect(() => {
    if (user) {
      getResults();
    }
  }, []);

  return (
    <resultsContext.Provider value={{ results }}>
      {children}
    </resultsContext.Provider>
  );
};
