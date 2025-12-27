import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Outlet, useParams } from "react-router-dom";
import CircularLoading from "../components/CircularLoading";
import NotFound from "../components/NotFound";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useClassroomContext } from "../contexts/student/ClassroomsContext";
import { useUserContext } from "../contexts/UserContext";
import JoinClassroom from "../pages/teacher/classroom/JoinClassroom";
import { submitRequest } from "../utils/submitRequest";

export default function StudentClassroomHOC() {
  const { clid } = useParams();
  const { classrooms } = useClassroomContext();
  const { user } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  const [classroomProfile, setClassroomProfile] = useState(null);
  const [classroom, setClassroom] = useState(null);
  const [isMember, setIsMember] = useState(null);

  useEffect(() => {
    if (!classrooms || !clid) return;
    const classroom =
      classrooms.find((cls) => String(cls.id) === String(clid)) || false;
    if (classroom) {
      setClassroom(classroom);
    } else {
      submitRequest({
        url: "/classroom/classroom",
        method: "GET",
        params: { classroom_id: clid },
        setIsLoading,
        onSuccess: (response) => {
          setClassroom(() => response.classroom);
        },
        onError: (res) => {
          setClassroom("");
          toast.error(res?.error || "Failed to load classroom");
        },
      });
    }
  }, [classrooms, clid]);

  useEffect(() => {
    if (classroom) {
      setIsMember(
        classroom.participants.find((participant) => participant.id == user.id) || false
      );
    }
  }, [classroom]);

  useEffect(() => {
    if (isMember)
      submitRequest({
        url: "/classroom/profile",
        method: "GET",
        params: { classroom_id: classroom.id },
        setIsLoading,
        onSuccess: (res) => setClassroomProfile(res.profile),
        onError: () => {},
      });

  }, [isMember]);

  if (classroom == null) return <CircularLoading />;
  if (classroom === false) return <NotFound />;

  return isMember != null ? (
    isMember ? (
      <Outlet
        context={{
          classroomProfile,
          setClassroomProfile,
          classroom,
        }}
      />
    ) : (
      <JoinClassroom classroom={classroom}  setClassroom={setClassroom}/>
    )
  ) : (
    <CircularLoading />
  );
}
