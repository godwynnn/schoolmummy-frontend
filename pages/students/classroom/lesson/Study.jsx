import { MenuIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import CircularLoading from "../../../../components/CircularLoading";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { submitRequest } from "../../../../utils/submitRequest";
import StudentLesson from "./StudentLesson";

export default function Study() {
  const { classroom, classroomProfile, setClassroomProfile } = useOutletContext();
  const { ref, width } = useResizeObserver();
  const [lessonId, setLessonId] = useState(null);
  const [lessons, setLessons] = useState(null);
  const [lesson, setLesson] = useState(null);
  const { setIsLoading } = useLoadingContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  
  useEffect(() => {
    lessons && setLesson(lessons?.[0]);
  }, [lessons]);

  console.log(classroom)

  const getLessons = async (id) => {
    submitRequest({
      url: "/student/classroom/lessons",
      method: "GET",
      params: {
        lesson_id: id ? id : "",
        classroom_id: classroom.id,
      },
      onSuccess: (res) => {
        if (res.status == "success") {
          id ? setLesson(res.data) : setLessons(() => res.data);
        }
      },
    });
  };

  useEffect(() => {
    getLessons();
  }, []);

  useEffect(() => {
    if(lessonId) getLessons(lessonId);
  }, [lessonId]);

  return classroom != null ? (
    <section className="" ref={ref}>
      <div className="fixed" style={{ width: width }}>
        <section>
          <div>
            <div className="p-2 border-b border-gray-200">
              <p className="text-gray-600 text-xs font-normal">
                Study
              </p>{" "}
              <p className="text-gray-700 font-medium leading-normal text-sm">
                {classroom.name}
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

          {lessons != null ? (
            lessons?.length && lesson ? (
              <div>
                <StudentLesson
                  setLessons={setLessons}
                  classroomProfile={classroomProfile}
                  setClassroomProfile={setClassroomProfile}
                  lessons={lessons}
                  setMobileOpen={setMobileOpen}
                  mobileOpen={mobileOpen}
                  classroom={classroom}
                  lesson={lesson}
                  setLesson={setLesson}
                  setLessonId={setLessonId}
                />
              </div>
            ) : (
              <div className="p-2">
                <div className="mt-5 p-10 rounded-2xl border border-neutral-100 text-center flex flex-col items-center gap-2">
                  <p className="text-sm">No lessons yet</p>
                </div>
              </div>
            )
          ) : (
            <CircularLoading />
          )}
        </section>
      </div>
    </section>
  ) : (
    <CircularLoading />
  );
}
