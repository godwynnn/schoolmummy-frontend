import { MenuIcon, PlusCircleIcon } from "lucide-react";
import { useState } from "react";
import Button from "../../../../components/Button";
import { useModalContext } from "../../../../contexts/ModalContext";
import LessonsDropdown from "../../components/LessonDropdown";
import LessonForm from "../../components/LessonForm";
import TeacherLesson from "./TeacherLesson";

export default function TeacherStudy({ classroom, setClassroom }) {
  const { setModalStatus } = useModalContext();
  const [lesson, setLesson] = useState(classroom.lessons?.[0] || []);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <section>
      <div>
        <div className="p-4">
          <p className="text-gray-600 text-xs font-normal">Study </p>{" "}
          <p className="text-gray-700 font-medium">{classroom?.name}</p>
        </div>
        <div className="p-2 border-b border-gray-200 flex flex-row justify-between ">
          <div className="flex flex-row flex-wrap items-start gap-2">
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
          </div>
          <LessonsDropdown
            classroom={classroom}
            setClassroom={setClassroom}
            setLesson={setLesson}
          />
        </div>
      </div>

      {classroom.lessons.length ? (
        <div>
          <TeacherLesson
            setMobileOpen={setMobileOpen}
            mobileOpen={mobileOpen}
            classroom={classroom}
            lesson={lesson}
            setClassroom={setClassroom}
          />
        </div>
      ) : (
        <div className="p-2">
          <div className="mt-5 p-10 rounded-2xl border border-neutral-100 text-center flex flex-col items-center gap-2">
            <p className="text-sm">
              You have not added any lessons yet. Click on the button below to
              add.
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
              Icon={<PlusCircleIcon width={22} />}
            />
          </div>
        </div>
      )}
    </section>
  );
}
