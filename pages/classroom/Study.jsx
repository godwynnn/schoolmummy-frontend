import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import CircularLoading from "../../components/CircularLoading";
import NotFound from "../../components/NotFound";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { useUserContext } from "../../contexts/UserContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import JoinClassroom from "./JoinClassroom";
import StudentStudy from "./student/StudentStudy";
import TeacherStudy from "./teacher/TeacherStudy";

export default function Study() {
  const { setConfirmStatus } = useConfirmContext();

  const { ref, width } =
    useResizeObserver();
  const params = useParams();
  const classId = params.clid;
  const [classroom, setClassroom] = useState(null);
  const { setIsLoading } = useLoadingContext();
  const navigate = useNavigate();
  const location = useLocation();
  const { setModalStatus } = useModalContext();
  const { user } = useUserContext();
  const [teacherSchools, setTeacherSchools] = useState(null);

  useEffect(() => {
    submitRequest({
      url: "/academy/teacher-school-profile",
      method: "GET",
      setIsLoading,
      onSuccess: (response) => {
        setTeacherSchools(() => response.profiles);
      },
      onError: (err) => {
        toastMessage("error", err?.error || "Failed to get teacher profiles");
      },
    });
  }, []);

  // --- fetch classroom (keeps your original API call) ---
  useEffect(() => {
    if (classId && setIsLoading) {
      submitRequest({
        url: "/classroom/classroom",
        method: "GET",
        params: { classroom_id: classId },
        setIsLoading,
        onSuccess: (response) => {
          setClassroom(() => response.classroom);
        },
        onError: (err) => {
          setClassroom("");
          toastMessage("error", err?.error || "Failed to load classroom");
        },
      });
    }
  }, [classId, setIsLoading]);

  return classroom != null && user != null ? (
    classroom ? (
      user.id == classroom.user.id ||
      classroom.participants.find((participant) => participant.id == user.id) ||
      classroom.admins.find((admin) => admin.id == user.id) ? (
        <section className="" ref={ref}>
          <div className="fixed" style={{width:width}}>
            
          {user.id == classroom.user.id ||
          classroom.admins.find((admin) => admin.id == user.id) ? (
            <TeacherStudy classroom={classroom} setClassroom={setClassroom}/>
          ) : (
            <StudentStudy classroom={classroom} />
          )}
          </div>
        </section>
      ) : (
        <JoinClassroom classroom={classroom} setClassroom={setClassroom} />
      )
    ) : (
      <NotFound />
    )
  ) : (
    <CircularLoading />
  );
}
