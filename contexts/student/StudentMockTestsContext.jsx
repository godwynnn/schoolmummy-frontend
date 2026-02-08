import { createContext, useContext, useEffect, useState } from "react";
import { submitRequest } from "../../utils/submitRequest";
import { useUserContext } from "../UserContext";

const StudentMockTestsContext = createContext();
export const useStudentMockTestsContext = () =>
  useContext(StudentMockTestsContext);
export const StudentMockTestsContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [tests, setTests] = useState(null);
  const [quota, setQuota] = useState(null);

  const getTests = async () => {
    submitRequest({
      url: "/cbt/mock-test",
      method: "GET",
      onSuccess: (res) => {
        setTests(res?.data);
        setQuota(res?.quota);
      },
      onError: () => {
        setTests([]);
        setQuota(false);
      },
    });
  };

  useEffect(() => {
    if (user) {
      getTests();
    }
  }, [user]);

  return (
    <StudentMockTestsContext.Provider
      value={{ tests, quota, setTests, getTests }}
    >
      {children}
    </StudentMockTestsContext.Provider>
  );
};
