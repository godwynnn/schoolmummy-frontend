import { Dropdown } from "flowbite-react";
import { Calculator, Plus, School2, Users2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useClassroomContext } from "../contexts/business/schools/ClassroomsContext";
import { useSchoolsContext } from "../contexts/business/schools/SchoolsContext";
import { useModalContext } from "../contexts/ModalContext";
import AddSchool from "../pages/school/AddSchool";
import MockForm from "../pages/students/mock/components/MockForm";
import CreateClassroom from "../pages/teacher/classroom/CreateClassroom";
import CircularLoading from "./CircularLoading";
import TwoIcons from "./TwoIcons";

export default function BusinessToolsDropdown() {
  const { schools,setSchools } = useSchoolsContext();
  const { classrooms, getClassrooms } = useClassroomContext();
  const { setModalStatus } = useModalContext();
  const menus = [
    {
      title: "Mock test",
      Icon: (
        <TwoIcons
          Icon1={{ Icon: Calculator, size: 20 }}
          Icon2={{ Icon: Plus, size: 12 }}
          backgroundColor={"bg-gray-200 "}
        />
      ),
      onClick: () =>
        setModalStatus(() => ({
          isOpen: true,
          content: <MockForm />,
          title: `Create Mock Test`,
        })),
    },
    {
      title: "School",
      Icon: (
        <TwoIcons
          Icon1={{ Icon: School2, size: 20 }}
          Icon2={{ Icon: Plus, size: 12 }}
          backgroundColor={"bg-gray-200 "}
        />
      ),
      onClick: () =>
        setModalStatus(() => ({
          isOpen: true,
          content: <AddSchool  setSchools={setSchools}/>,
          title: `Add School`,
        })),
    },
    {
      title: "Classroom",
      Icon: (
        <TwoIcons
          Icon1={{ Icon: Users2, size: 20 }}
          Icon2={{ Icon: Plus, size: 12 }}
          backgroundColor={"bg-gray-200 "}
        />
      ),
      onClick: () =>
        setModalStatus(() => ({
          isOpen: true,
          content: <CreateClassroom />,
          title: `Create Classroom`,
        })),
    },
  ];
  return (
    <Dropdown
      placement="bottom-start"
      className="rounded-xl"
      label={
        <span className="hover:bg-gray-300 cursor-pointer h-9 bg-gray-200 flex items-center justify-center p-0 w-9 rounded-full">
          <Plus size={20} className="text-gray-800 cursor-pointer" />
        </span>
      }
      arrowIcon={false}
      inline
    >
      <div className="p-4 w-[250px]">
        <div className="flex flex-col gap-2">
          <div>
            <p className="text-xs font-semibold text-gray-600">Your Schools</p>
            <div className="mt-2">
              <ul>
                {schools != null ? (
                  schools.length ? (
                    schools.slice(0, 2).map((school) => (
                      <li key={school.id}>
                        <Link
                          onClick={close}
                          to={`/business/schools/${school.id}`}
                          className="flex-row hover:bg-gray-100 p-2 gap-3 flex items-center rounded-xl"
                        >
                          <span className="">
                            <School2 size={15} className="text-gray-600" />
                          </span>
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
                  className="text-xs hover:underline hover:text-teal-600"
                  to={"/business/schools"}
                >
                  See all
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div>
            <p className="text-xs font-semibold text-gray-600">
              Your Classrooms
            </p>
            <div className="mt-2">
              <ul>
                {classrooms != null ? (
                  classrooms.length ? (
                    <>
                      {classrooms.slice(0, 2).map((classroom) => (
                        <li key={classroom.id}>
                          <Link
                            onClick={close}
                            to={`/teacher-workspace/classrooms/${classroom.id}`}
                            className="flex-row hover:bg-gray-100 p-2 gap-3 flex items-center rounded-xl"
                          >
                            <span className="">
                              <Users2 size={15} className="text-gray-600" />
                            </span>
                            <span className="text-sm font-medium">
                              {classroom.name}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </>
                  ) : (
                    <p className="text-xs">No classrooms created</p>
                  )
                ) : (
                  <CircularLoading />
                )}
              </ul>
              <div className="flex justify-end">
                <Link
                  className="text-xs hover:underline hover:text-teal-600"
                  to={"/teacher-workspace/classrooms"}
                >
                  See all
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-5">
          <p className="text-lg font-semibold">Create</p>
          <ul>
            {menus.map((menu) => (
              <li
               key={menu.title}
                onClick={() => {
                  close();
                  menu.onClick?.();
                }}
                className="flex-row hover:bg-gray-100 p-2 cursor-pointer gap-3 flex items-center rounded-xl"
              >
                <span className="h-9 w-9 flex items-center justify-center bg-gray-200 rounded-full">
                  {menu.Icon}
                </span>
                <span className="text-sm font-medium">{menu.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Dropdown>
  );
}
