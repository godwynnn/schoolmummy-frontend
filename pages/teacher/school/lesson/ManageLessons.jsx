import { MenuIcon, PlusCircleIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import Button from "../../../../components/Button";
import CircularLoading from "../../../../components/CircularLoading";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import UpgradeInfoCard from "../../../../HOCS/UpgradeInfoCard";
import { submitRequest } from "../../../../utils/submitRequest";
import LessonForm from "../../components/LessonForm";
import TeacherLesson from "./TeacherLesson";

export default function ManageLessons() {
  const { schoolProfile, setSchoolProfile, classProfile } = useOutletContext();
  const { ref, width } = useResizeObserver();
  const { setModalStatus } = useModalContext();
  const [lessonId, setLessonId] = useState(null);
  const [lessons, setLessons] = useState(null);
  const [lesson, setLesson] = useState(null);
  const { setIsLoading } = useLoadingContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    lessons && setLesson(lessons?.[0]);
  }, [lessons]);

  const getLessons = async (id) => {
    submitRequest({
      url: "/teacher/school/lessons",
      method: "GET",
      params: {
        lesson_id: id ? id : "",
        school_class_id: classProfile.school_class.id,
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
    getLessons(lessonId);
  }, [lessonId]);

  return (
    <UpgradeInfoCard
      requiredPlan="businessplus"
      activePlan={classProfile.school.plan?.name}
      element={
        <section className="" ref={ref}>
          <div className="fixed" style={{ width: width }}>
            <section>
              <div>
                <div className="p-2 border-b border-gray-200">
                  <p className="text-gray-600 text-xs font-normal">
                    Manage Lessons{" "}
                  </p>{" "}
                  <p className="text-gray-700 font-medium leading-normal text-sm">
                    {classProfile?.school_class?.name} -{" "}
                    {schoolProfile.school?.name}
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
                    <TeacherLesson
                      setLessons={setLessons}
                      lessons={lessons}
                      classProfile={classProfile}
                      setMobileOpen={setMobileOpen}
                      mobileOpen={mobileOpen}
                      schoolProfile={schoolProfile}
                      lesson={lesson}
                      setLesson={setLesson}
                      setLessonId={setLessonId}
                      setSchoolProfile={setSchoolProfile}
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
                                setLesson={setLesson}
                                setLessons={setLessons}
                                classProfile={classProfile}
                                schoolProfile={schoolProfile}
                                setSchoolProfile={setSchoolProfile}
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
                )
              ) : (
                <CircularLoading />
              )}
            </section>
          </div>
        </section>
      }
    />
  );
}
