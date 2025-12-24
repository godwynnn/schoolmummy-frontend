import { PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../../components/Button";
import { useClassroomContext } from "../../../contexts/business/school/ClassroomsContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";
import TestCard from "../../students/cbt/components/TestCard";

export default function ManageSchoolClassTests() {
  const { classrooms } = useClassroomContext();
  const { user } = useUserContext();
  const navigate = useNavigate();
  const params = useParams();
  const classroomId = params.cpid;
  const [classroom, setClassroom] = useState(null);
  const { setIsLoading } = useLoadingContext();
  const [tests, setTests] = useState([]);
  const schoolId=params.spid

  useEffect(() => {
    // Fetch tests from API (mocked here)
    submitRequest({
      url: "/cbt/tests",
      method: "GET",
      params: { classroom_id: classroomId },
      onSuccess: (response) => {
        setTests(response.data);
      },
    });
  }, []);

  useEffect(() => {
    if (classroomId && setIsLoading) {
      submitRequest({
        url: "/classroom/classroom",
        method: "GET",
        params: { classroom_id: classroomId },
        setIsLoading,
        onSuccess: (response) => {
          setClassroom(() => response.classroom);
        },
        onError: (err) => {
          toastMessage("error", err?.error || "Failed to load classroom");
        },
      });
    }
  }, [classroomId, setIsLoading]);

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
          onClick={() => navigate(`../test/create`)}
          text={"Create test"}
          Icon={PlusCircle}
        />
      </div>

      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {tests.map((test, i) => (
            
            <TestCard test={test} key={i} url={`/teacher-workspace/school/${schoolId}/class/${classroomId}/manage/test/${test.id}`}/>
          ))}
        </div>
      </div>
    </div>
  );
}
