import { PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import Button from "../../../../../components/Button";
import { useLoadingContext } from "../../../../../contexts/LoadingContext";
import { useUserContext } from "../../../../../contexts/UserContext";
import { submitRequest } from "../../../../../utils/submitRequest";
import TestCard from "../components/TestCard";

export default function ManageTests() {
  const { classroom } = useOutletContext();
  const { user } = useUserContext();
  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();
  const [tests, setTests] = useState([]);
  useEffect(() => {
    // Fetch tests from API (mocked here)
    submitRequest({
      url: "/cbt/classroom/tests",
      method: "GET",
      params: { classroom_id: classroom.id },
      onSuccess: (response) => {
        setTests(response.data);
      },
    });
  }, []);


  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-teal-700">CBT Dashboard</h1>
        <p className="text-gray-600">Manage and take tests with ease</p>
      </div>

      {/* Create Test Button */}
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-3xl font-bold text-gray-800">CBT</h1>
        <Button
          onClick={() => navigate(`create`)}
          text={"Create test"}
          Icon={PlusCircle}
        />
      </div>

      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {tests.map((test, i) => (
            <TestCard test={test} key={i} classroom={classroom}/>
          ))}
        </div>
      </div>
    </div>
  );
}
