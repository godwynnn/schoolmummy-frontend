import { MenuIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import CircularLoading from "../../../../../components/CircularLoading";
import NotFound from "../../../../../components/NotFound";
import { useConfirmContext } from "../../../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../../contexts/ModalContext";
import { useUserContext } from "../../../../../contexts/UserContext";
import { submitRequest } from "../../../../../utils/submitRequest";
import toastMessage from "../../../../../utils/toast";
import StudentLesson from "./StudentLesson";

export default function Study() {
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

  useEffect(() => {
    classroom && !lessonId && setLessonId(classroom?.lessons?.[0]?.id);
  }, [classroom]);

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
      <section className="" ref={ref}>
        <div className="fixed" style={{ width: width }}>
          <section>
            <div>
              <div className="p-2 border-b border-gray-200">
                <p className="text-gray-600 text-xs font-normal">
                 Study
                </p>{" "}
                <p className="text-gray-700 font-medium leading-normal text-sm">
                  {classroom?.name}
                </p>
              </div>
              <div className="border-b md:hidden  border-gray-200 flex flex-row items-center gap-2 p-2">
                {/* <MobileLessonSideBar element={<Sidebar />} /> */}
                <div className="w-full flex items-center gap-1">
                  <button className="cursor-pointer ml-2">
                    <MenuIcon
                      size={20}
                      className="cursor-pointer"
                      onClick={() => setMobileOpen(true)}
                    />
                  </button>
                  <p>Lessons</p>
                </div>
                <div></div>
              </div>
            </div>

            {classroom.lessons.length && lessonId ? (
              <div>
                <StudentLesson
                  setMobileOpen={setMobileOpen}
                  mobileOpen={mobileOpen}
                  classroom={classroom}
                  lessonId={lessonId}
                  setLessonId={setLessonId}
                  setClassroom={setClassroom}
                />
              </div>
            ) : (
              <div className="p-2">
                <div className="mt-5 p-10 rounded-2xl border border-neutral-100 text-center flex flex-col items-center gap-2">
                  <p className="text-sm">No lessons available.</p>
                </div>
              </div>
            )}
          </section>
        </div>
      </section>
    ) : (
      <NotFound />
    )
  ) : (
    <CircularLoading />
  );
}
