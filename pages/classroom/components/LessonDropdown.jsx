import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { Book, ChevronDown, PlusCircleIcon } from "lucide-react";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import { useModalContext } from "../../../contexts/ModalContext";
import LessonForm from "./LessonForm";

export default function LessonsDropdown({ classroom, setClassroom, setLesson }) {
  const { setModalStatus } = useModalContext();

  return (
    <Popover className={""}>
      <PopoverButton className="cursor-pointer hover:text-gray-900 rounded-md text-sm flex items-center justify-items-center outline-0">
        <div className="">
          <p className="p-2 py-1 rounded-lg flex gap-1 items-center justify-center hover:bg-gray-200 font-medium">
            Lessons <ChevronDown size={18} />
          </p>
        </div>
      </PopoverButton>
      <PopoverPanel
        transition
        className="overflow-y-auto overflow-hidden border border-gray-200 absolute right-2 bg-white z-[1000] w-[300px] shadow-md flex-col p-4 mt-2 rounded-xl flex transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
      >
        {({ close }) => (
          <div className="">
            <div className="flex flex-col gap-2">
              <div>
                <p className="text-xs font-semibold text-gray-600">Lessons</p>
                <div className="mt-5">
                  <ul>
                    {classroom.lessons != null ? (
                      classroom.lessons.length ? (
                        classroom.lessons.map((lesson) => (
                          <li

                            onClick={()=>setLesson(lesson)}
                            className="flex-row hover:bg-gray-100 p-2 gap-3 flex items-center rounded-xl cursor-pointer"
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
                  <div className="flex justify-end"></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </PopoverPanel>
    </Popover>
  );
}
