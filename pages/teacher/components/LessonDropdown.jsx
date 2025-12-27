import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { Book, ChevronDown, PlusCircleIcon } from "lucide-react";
import { useState } from "react";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import { useModalContext } from "../../../contexts/ModalContext";
import LessonForm from "./LessonForm";

export default function LessonsDropdown({
  schoolProfile,
  setSchoolProfile,
  classProfile,
  lessons,
  setLessonId,
  setLessons,
  isAdmin,
}) {
  const { setModalStatus } = useModalContext();
  const [activeLessonTitle, setActiveLessonTitle] = useState("Lessons");

  return (
    <Popover className={"w-full"}>
      <PopoverButton className="cursor-pointer w-full relative hover:text-gray-900 text-sm outline-0 flex  gap-1 items-center  p-2 rounded-lg hover:bg-gray-100 ">
        <p className="font-medium truncate w-36 text-left">
          {activeLessonTitle}
        </p>
        <ChevronDown size={18} />
      </PopoverButton>

      <PopoverPanel
        transition
        className="overflow-y-auto overflow-hidden absolute  z-[1000] w-full max-w-[220px] flex-col p-1 pt-1 pb-2 flex transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
      >
        {({ close }) => (
          <div className="p-3 border border-gray-200  shadow-md bg-white  rounded-xl">
            <div className="flex flex-col gap-2">
              <div>
                <p className="text-xs font-semibold text-gray-600">Lessons</p>
                <div className="mt-5">
                  <ul>
                    {lessons != null ? (
                      lessons.length ? (
                        lessons.map((lesson) => (
                          <li
                            onClick={() => {
                              setLessonId(lesson);
                              setActiveLessonTitle(lesson.title);
                              close();
                            }}
                            className="flex-row hover:bg-gray-100 p-2 gap-3 flex items-center rounded-xl cursor-pointer "
                          >
                            <span className="">
                              <Book size={15} className="text-gray-600" />
                            </span>
                            <span className="text-sm font-medium">
                              {lesson.title}
                            </span>
                          </li>
                        ))
                      ) : (
                        <p className="text-xs">No lessons created</p>
                      )
                    ) : (
                      <CircularLoading />
                    )}
                  </ul>

                  <div className="mt-5">
                    <Button
                      fullWidth
                      onClick={() =>
                        setModalStatus(() => ({
                          isOpen: true,
                          content: (
                            <LessonForm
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
              </div>
            </div>
          </div>
        )}
      </PopoverPanel>
    </Popover>
  );
}
