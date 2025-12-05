import { Award, Book, Clock, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CircularLoading from "../../../components/CircularLoading";
import { useClassroomContext } from "../../../contexts/business/school/ClassroomsContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";
import StudentTests from "../student/StudentTests";
import TeacherTests from "../teacher/TeacherTests";

export default function Tests() {
  const { classrooms } = useClassroomContext();
  const { user } = useUserContext();
  const navigate = useNavigate();
  const params = useParams();
  const classroomId = params.clid;
  const [classroom, setClassroom] = useState(null);
  const { setIsLoading } = useLoadingContext()
  const [tests, setTests] = useState([]);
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
  const recentActivities = [
    {
      type: "test",
      id: 1,
      title: "Mathematics Test started",
      date: "Oct 1, 2025",
    },
    {
      type: "competition",
      id: 2,
      title: "Registered for Science Fair",
      date: "Sept 29, 2025",
    },
    {
      type: "test",
      id: 3,
      title: "English Comprehension completed",
      date: "Sept 28, 2025",
    },
    {
      type: "competition",
      id: 5,
      title: "Joined Debate Competition",
      date: "Sept 27, 2025",
    },
  ];

  const statsCards = [
    { icon: Book, title: "Total Tests", desc: 12 },
    { icon: Users, title: "Participants", desc: 245 },
    { icon: Clock, title: "Upcoming", desc: 5 },
    { icon: Award, title: "Competitions", desc: 8 },
  ];

  return (
    <section>

      {user != null && classroom != null ? user.id == classroom.user.id || classroom.user.id == user.id ? (
        <TeacherTests />
      ) : (
        <StudentTests />
      ) :
        <CircularLoading />}
    </section>
  );
}
