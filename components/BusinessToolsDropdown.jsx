import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { Building2, ChevronDown, Plus, School2, Users2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useClassroomContext } from "../contexts/business/school/ClassroomsContext";
import { useSchoolProfilesContext } from "../contexts/business/school/SchoolProfilesContext";
import CircularLoading from "./CircularLoading";
import TwoIcons from "./TwoIcons";

export default function BusinessToolsDropdown() {
  const { schoolProfiles } = useSchoolProfilesContext();
  const { classrooms, schoolClassroomProfiles, getClassrooms } =
    useClassroomContext();

  const menus = [
    {
      title: "School",
      Icon: (
        <TwoIcons
          Icon1={{ Icon: School2, size: 20 }}
          Icon2={{ Icon: Plus, size: 12 }}
          backgroundColor={"bg-gray-200 "}
        />
      ),
      to: "/business/create-school",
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
      to: "/business/create-classroom",
    },
    {
      title: "Organization",
      Icon: (
        <TwoIcons
          Icon1={{ Icon: Building2, size: 20 }}
          Icon2={{ Icon: Plus, size: 12 }}
          backgroundColor={"bg-gray-200 "}
        />
      ),
      to: "/business/create-classroom",
    },
  ];
  return (
    <Popover className={""}>
      <PopoverButton className="cursor-pointer hover:text-gray-900 rounded-md text-sm flex items-center justify-items-center outline-0">
        <div className="">
          <p className="p-2 rounded-xl flex gap-1 items-center justify-center hover:bg-gray-200 font-medium">
            Business <ChevronDown size={18} />
          </p>
        </div>
      </PopoverButton>
      <PopoverPanel
        transition
        className="overflow-y-auto overflow-hidden border border-gray-200 absolute bg-white z-10 w-[300px] shadow-md flex-col p-4 mt-2 rounded-xl flex transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
      >
        {({ close }) => (
          <div className="">
            <div className="flex flex-col gap-2">
              <div>
                <p className="text-xs font-semibold text-gray-600">
                  Your Schools
                </p>
                <div className="mt-2">
                  <ul>
                    {schoolProfiles != null ? (
                      schoolProfiles.length ? (
                        schoolProfiles.slice(0, 2).map((school) => (
                          <li>
                            <Link
                              onClick={close}
                              to={`/business/school/${school.id}`}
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
                    {classrooms != null && schoolClassroomProfiles != null ? (
                      classrooms.length + schoolClassroomProfiles.length ? (
                        <>
                          {classrooms.slice(0, 2).map((classroom) => (
                            <li>
                              <Link
                                onClick={close}
                                to={`/business/classroom/${classroom.id}`}
                                className="flex-row hover:bg-gray-100 p-2 gap-3 flex items-center rounded-xl"
                              >
                                <span className="">
                                  <Users2
                                    size={15}
                                    className="text-gray-600"
                                  />
                                </span>
                                <span className="text-sm font-medium">
                                  {classroom.name}
                                </span>
                              </Link>
                            </li>
                          ))}
                          {schoolClassroomProfiles
                            .slice(0, 2)
                            .map((classroom) => (
                              <li>
                                <Link
                                  onClick={close}
                                  to={`/business/classroom/${classroom.id}`}
                                  className="flex-row hover:bg-gray-100 p-2 gap-3 flex items-center rounded-xl"
                                >
                                  <span className="">
                                    <Users2
                                      size={15}
                                      className="text-gray-600"
                                    />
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
                      to={"/business/classrooms"}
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
                  <li>
                    <Link
                      onClick={close}
                      to={menu.to}
                      className="flex-row hover:bg-gray-100 p-2 gap-3 flex items-center rounded-xl"
                    >
                      <span className="h-9 w-9 flex items-center justify-center bg-gray-200 rounded-full">
                        {menu.Icon}
                      </span>
                      <span className="text-sm font-medium">{menu.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </PopoverPanel>
    </Popover>
  );
}
