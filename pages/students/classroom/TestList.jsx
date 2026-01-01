import {
  ClipboardList
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { submitRequest } from "../../../utils/submitRequest";

import CircularLoading from "../../../components/CircularLoading";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import TestCard from "./test/components/TestCard";

const TestList = ({}) => {
  const {isLoading, setIsLoading} = useLoadingContext();
  const navigate = useNavigate();
  const [tests, setTests] = useState(null);
  const { clid } = useParams();
  // console.log(clid)

  console.log(tests)
  useEffect(() => {
    submitRequest({
      url: `/cbt/classroom/tests/${clid}`,
      method: "GET",
      setIsLoading,
      onSuccess: (response) => {
        if (response?.status === "success") {
          setTests(response?.data);
        }
      },
      onError: () => {
        setTests([]);
      },
    });
  }, []);

  document.title = "Classroom Tests - SchoolMummy";

  return (
    <div className="p-2">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <p className="text-gray-600 text-sm">Classroom Tests</p>
        </div>
      </div>

      {/* Loading Spinner */}
      {tests != null ? (
        tests.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tests.map((test, i) => <TestCard  key={i} test={test} />)}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-20">
            <ClipboardList className="w-12 h-12 mx-auto text-gray-400 mb-3" />
            <p>No tests available yet.</p>
          </div>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
};

export default TestList;
