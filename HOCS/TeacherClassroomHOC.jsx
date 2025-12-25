import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Outlet, useParams } from "react-router-dom";
import CircularLoading from "../components/CircularLoading";
import NotFound from "../components/NotFound";
import { useClassroomContext } from "../contexts/business/schools/ClassroomsContext";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useUserContext } from "../contexts/UserContext";
import { submitRequest } from "../utils/submitRequest";

export default function TeacherClassroomHOC() {
  const { clid } = useParams();
  const { classrooms } = useClassroomContext();
  const { user } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  const [classroom, setClassroom] = useState(null);
  const [isAdmin, setIsAdmin] = useState(null);

  console.log('Here')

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
      setIsAdmin(
        classroom.admins.find((admin) => admin.id == user.id) ||
          classroom.user.id == user.id ||
          false
      );
    }
  }, [classroom]);

  if (classroom == null) return <CircularLoading />;
  if (classroom === false) return <NotFound />;
  if (isAdmin === false) return <NotFound />;

  return (
    <Outlet
      context={{
        classroom,
      }}
    />
  );
}
