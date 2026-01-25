import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
} from "@headlessui/react";
import { Calculator, Plus, School2, Users2 } from "lucide-react";
import { Fragment } from "react";
import { Link } from "react-router-dom";

import { useModalContext } from "../contexts/ModalContext";
import { useClassroomContext } from "../contexts/sms/schools/ClassroomsContext";
import { useSchoolsContext } from "../contexts/sms/schools/SchoolsContext";
import { useStudentMockTestsContext } from "../contexts/student/StudentMockTestsContext";
import AddSchool from "../pages/sms/AddSchool";
import MockForm from "../pages/students/mock/components/MockForm";
import CreateClassroom from "../pages/teacher/classroom/CreateClassroom";
import CircularLoading from "./CircularLoading";
import TwoIcons from "./TwoIcons";

export default function CreateDropdown() {
  const { schools, setSchools } = useSchoolsContext();
  const { classrooms } = useClassroomContext();
  const { setModalStatus } = useModalContext();
  const { tests, getTests, quota, setTests } = useStudentMockTestsContext();

  const menus = [
    {
      title: "Mock test",
      Icon: (
        <TwoIcons
          Icon1={{ Icon: Calculator, size: 20 }}
          Icon2={{ Icon: Plus, size: 12 }}
          backgroundColor="bg-gray-200"
        />
      ),
      onClick: () =>
        setModalStatus({
          isOpen: true,
          content: <MockForm getTests={getTests} quota={quota} />,
          title: "Create Mock Test",
        }),
    },
    {
      title: "School",
      Icon: (
        <TwoIcons
          Icon1={{ Icon: School2, size: 20 }}
          Icon2={{ Icon: Plus, size: 12 }}
          backgroundColor="bg-gray-200"
        />
      ),
      onClick: () =>
        setModalStatus({
          isOpen: true,
          content: <AddSchool setSchools={setSchools} />,
          title: "Add School",
        }),
    },
    {
      title: "Classroom",
      Icon: (
        <TwoIcons
          Icon1={{ Icon: Users2, size: 20 }}
          Icon2={{ Icon: Plus, size: 12 }}
          backgroundColor="bg-gray-200"
        />
      ),
      onClick: () =>
        setModalStatus({
          isOpen: true,
          content: <CreateClassroom />,
          title: "Create Classroom",
        }),
    },
  ];

  return (
    <Popover className="relative">
      {({ close }) => (
        <>
          <PopoverButton className="outline-none">
            <span className="hover:bg-gray-200 cursor-pointer h-9 w-9 flex items-center justify-center rounded-full">
              <Plus size={20} strokeWidth={3} />
            </span>
          </PopoverButton>

          <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 translate-y-1"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-1"
          >
            <PopoverPanel
              className="
                absolute right-0 mt-2
                p-2 bg-gray-200 w-[300px]
                border border-gray-300
                md:w-[350px] rounded-3xl
                 shadow-xl z-50
              "
            >
              <div className="p-4 space-y-4 bg-white rounded-2xl">
                {/* Schools */}
                <div>
                  <p className="text-xs font-semibold text-gray-600">
                    Your Schools
                  </p>

                  <div className="mt-2">
                    <ul>
                      {schools != null ? (
                        schools.length ? (
                          schools.slice(0, 2).map((school) => (
                            <li key={school.id}>
                              <Link
                                onClick={close}
                                to={`/sms/schools/${school.id}`}
                                className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100"
                              >
                                <School2 size={15} className="text-gray-600" />
                                <span className="text-sm font-medium">
                                  {school.name}
                                </span>
                              </Link>
                            </li>
                          ))
                        ) : (
                          <p className="text-xs">No schools created</p>
                        )
                      ) : (
                        <CircularLoading />
                      )}
                    </ul>

                    <div className="flex justify-end">
                      <Link
                        onClick={close}
                        to="/sms/schools"
                        className="text-xs hover:underline hover:text-teal-600"
                      >
                        See all
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Classrooms */}
                <div>
                  <p className="text-xs font-semibold text-gray-600">
                    Your Classrooms
                  </p>

                  <div className="mt-2">
                    <ul>
                      {classrooms != null ? (
                        classrooms.length ? (
                          classrooms.slice(0, 2).map((classroom) => (
                            <li key={classroom.id}>
                              <Link
                                onClick={close}
                                to={`/teacher-workspace/classrooms/${classroom.id}`}
                                className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100"
                              >
                                <Users2 size={15} className="text-gray-600" />
                                <span className="text-sm font-medium">
                                  {classroom.name}
                                </span>
                              </Link>
                            </li>
                          ))
                        ) : (
                          <p className="text-xs">No classrooms created</p>
                        )
                      ) : (
                        <CircularLoading />
                      )}
                    </ul>

                    <div className="flex justify-end">
                      <Link
                        onClick={close}
                        to="/teacher-workspace/classrooms"
                        className="text-xs hover:underline hover:text-teal-600"
                      >
                        See all
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Create */}
                <div>
                  <p className="text-lg font-semibold">Create</p>
                  <ul>
                    {menus.map((menu) => (
                      <li
                        key={menu.title}
                        onClick={() => {
                          close();
                          menu.onClick();
                        }}
                        className="flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-gray-100"
                      >
                        <span className="h-9 w-9 flex items-center justify-center bg-gray-200 rounded-full">
                          {menu.Icon}
                        </span>
                        <span className="text-sm font-medium">
                          {menu.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </PopoverPanel>
          </Transition>
        </>
      )}
    </Popover>
  );
}
