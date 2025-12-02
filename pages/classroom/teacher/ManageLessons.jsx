import { MenuIcon, PlusCircleIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import NotFound from "../../../components/NotFound";
import { useConfirmContext } from "../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";
import LessonsDropdown from "../components/LessonDropdown";
import LessonForm from "../components/LessonForm";
import TeacherLesson from "./TeacherLesson";

export default function ManageLessons() {
  const { setConfirmStatus } = useConfirmContext();
  const { ref, width } = useResizeObserver();
  const params = useParams();
  const classId = params.clid;
  const [classroom, setClassroom] = useState(null);
  const { setIsLoading } = useLoadingContext();
  const navigate = useNavigate();
  const location = useLocation();
  const { setModalStatus } = useModalContext();
  const { user } = useUserContext();
  const [lessonId, setLessonId] = useState(classroom?.lessons?.[0]?.id);
  const [mobileOpen, setMobileOpen] = useState(false);


  useEffect(()=>{
    (classroom && !lessonId) && setLessonId(classroom?.lessons?.[0]?.id)
  },[classroom])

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
          <div className="fixed" style={{ width: width }}>
            {user.id == classroom.user.id ||
            classroom.admins.find((admin) => admin.id == user.id) ? (
              <section>
                <div>
                  <div className="p-2">
                    <p className="text-gray-600 text-xs font-normal">
                      Manage Lessons{" "}
                    </p>{" "}
                    <p className="text-gray-700 font-medium">
                      {classroom?.name}
                    </p>
                  </div>
                  <div className="border-b border-t border-gray-200 flex flex-row items-center gap-2 p-2">
                      {/* <MobileLessonSideBar element={<Sidebar />} /> */}
                      <div className="lg:hidden w-full flex items-center">
                        <button className="cursor-pointer ml-2">
                          <MenuIcon
                            size={20}
                            className="cursor-pointer"
                            onClick={() => setMobileOpen(true)}
                          />
                        </button>
                    </div>
                    <div>

                    <LessonsDropdown
                      classroom={classroom}
                      setClassroom={setClassroom}
                      setLesson={setLessonId}
                    />
                    </div>
                  </div>
                </div>

                {classroom.lessons.length && lessonId ? (
                  <div>
                    <TeacherLesson
                      setMobileOpen={setMobileOpen}
                      mobileOpen={mobileOpen}
                      classroom={classroom}
                      lessonId={lessonId}
                      setClassroom={setClassroom}
                    />
                  </div>
                ) : (
                  <div className="p-2">
                    <div className="mt-5 p-10 rounded-2xl border border-neutral-100 text-center flex flex-col items-center gap-2">
                      <p className="text-sm">
                        You have not added any lessons yet. Click on the button
                        below to add.
                      </p>

                      <Button
                        onClick={() =>
                          setModalStatus(() => ({
                            isOpen: true,
                            content: (
                              <LessonForm
                                classroom={classroom}
                                setClassroom={setClassroom}
                              />
                            ),
                            title: "Add Lesson",
                          }))
                        }
                        text={"Add Lesson"}
                        Icon={PlusCircleIcon}
                      />
                    </div>
                  </div>
                )}
              </section>
            ) : (
              <p>You are not permitted to use this page</p>
            )}
          </div>
        </section>
      ) : (
        <p>You are not permitted to use this page</p>
      )
    ) : (
      <NotFound />
    )
  ) : (
    <CircularLoading />
  );
}
