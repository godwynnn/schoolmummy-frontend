import { SettingsOutlined } from "@mui/icons-material";
import {
  Building2,
  CalendarDays,
  FileQuestion,
  GitBranch,
  GraduationCap,
  History,
  IdCard,
  NotebookText,
  School2,
  Settings,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import InfoCard from "../../components/InfoCard";
import LargeOverviewCard from "../../components/LargeOverviewCard";
import NotFound from "../../components/NotFound";
import { useModalContext } from "../../contexts/ModalContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { useUserContext } from "../../contexts/UserContext";
import AdminCampusUI from "./components/AdminCampusUI";
import CampusCard from "./components/CampusCard";
import InviteTeacher from "./components/InviteTeacher";
import TeacherCampusUI from "./components/TeacherCampusUI";
import Teachers from "./components/Teachers";

function School() {
  const { ref } = useResizeObserver();
  const { schoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const { user } = useUserContext();
  const params = useParams();
  const schoolId = params.id;
  const navigate = useNavigate();
  const { setModalStatus } = useModalContext();

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialTab = queryParams.get("tab") || "overview";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [teacherCampusProfiles, setTeacherCampusProfiles] = useState(null);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setActiveTab(q.get("tab") || "overview");
  }, [location.search]);

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(() => schoolProfiles.find((s) => s.id == schoolId) || "");
    }
  }, [schoolProfiles, schoolId]);

  useEffect(() => {
    if (school) {
      setTeacherCampusProfiles(
        () =>
          school.teacher_campus_profiles.filter((p) => p.user.id == user.id) ||
          ""
      );
    }
  }, [school]);

  document.title = `${school?.name || ""} - SchoolMummy`;
  const tools = [
    {
      title: "Teachers",
      color: "border-green-200",
      icon: Users,
      url: `/schools/teachers/${schoolId}`,
      desc: "Teachers manager - add and remove classes",
    },
    {
      title: `${school?.academic_class_name || "Classes"}`,
      color: "border-green-200",
      icon: School2,
      url: `/schools/manage/${school?.academic_class_name}/${schoolId}`,
      desc: `${
        school?.academic_class_name || "Class"
      } manager - add and remove ${school?.academic_class_name || "classes"} `,
    },
    {
      title: "Faculties",
      color: "border-green-200",
      icon: GraduationCap,
      url: `/schools/manage/faculties/${schoolId}`,
      desc: "Faculties manager - add and remove faculties",
    },
    {
      title: "Departments",
      color: "border-green-200",
      icon: GitBranch,
      url: `/schools/manage/departments/${schoolId}`,
      desc: "Departments manager - add and remove departments",
    },
    {
      title: "Subjects",
      color: "border-purple-200",
      icon: NotebookText,
      url: `/schools/subjects/${schoolId}`,
      desc: "Subjects manager - add and remove subjects",
    },
    {
      title: "Sessions",
      color: "border-purple-200",
      icon: CalendarDays,
      url: `/schools/sessions/${schoolId}`,
      desc: "Sessions manager - add and remove session",
    },
    {
      title: "Academic Cycle",
      color: "border-purple-200",
      icon: History,
      url: `/schools/academic-cycles/${schoolId}`,
      desc: "Academic cycles manager - add and remove terms/semesters",
    },
    {
      title: "Campuses",
      color: "border-purple-200",
      icon: Building2,
      url: `/schools/campuses/${schoolId}`,
      desc: "Campuses manager - add and remove campuses, etc",
    },
    {
      title: "Test Types",
      color: "border-purple-200",
      icon: FileQuestion,
      url: `/schools/tests/${schoolId}`,
      desc: "Tests manager - add and remove test types like tests, exams etc",
    },
    {
      title: "ID Cards",
      color: "border-purple-200",
      icon: IdCard,
      url: `/schools/${schoolId}/manage/cards`,
      desc: "ID manager - View and download teacher and student ID cards",
    },
    {
      title: "Profile",
      color: "border-gray-200",
      icon: Settings,
      url: `/schools/profile/${schoolId}`,
      desc: "Change school profile and other settings",
    },
  ];

  const data = school && [
    {
      label: "Teachers",
      value: "teachers",
      content: (
        <Teachers teachers={school?.teacher_school_profiles} school={school} />
      ),
    },
    // {
    //   label: "Campuses",
    //   value: "campuses",
    //   content: <Campuses school={school} />,
    // },
  ];

  const handleTabChange = (value) => {
    setActiveTab(value);
    navigate(`?tab=${value}`, { replace: false }); // 👈 push tab to URL
  };

  return (
    <div className="relative" ref={ref}>
      {school != null ? (
        school.id ? (
          <>
            <div className="border-b border-gray-200 p-2 pb-1">
              <div className="flex flex-row justify-between">
                <div>
                  <span className="text-gray-500 text-xs">School</span>
                </div>
                {school.user.id == user.id && (
                  <div title={"Manage"} className="inline md:hidden">
                    <Link
                      to={`/schools/manage/${school.id}`}
                      className="flex flex-row gap-2 items-center p-2 px-3 rounded-xl hover:bg-teal-50"
                    >
                      <SettingsOutlined fontSize="small" title={"Manage"} />{" "}
                      <span className="hidden md:inline text-sm">Manage</span>
                    </Link>
                    {/* <Dropdown
                    label={
                      <Button
                        useDefault
                        variant="ghost"
                        className="cursor-pointer border-0 hover:bg-gray-200 hover:text-black h-8 w-8 rounded-full p-0"
                        text={
                          <MoreVertOutlined
                            fontSize="small"
                            className="text-gray-400"
                          />
                        }
                      />
                    }
                    arrowIcon={false}
                    inline
                  >
                    <DropdownItem
                      className="flex items-center gap-2"
                      onClick={() => navigate(`/schools/manage/${school.id}`)}
                    >
                   
                     <SettingsOutlined fontSize="small" /> <span>Manage school</span>
                    </DropdownItem>
                    <DropdownItem
                      className="flex items-center gap-2"
                      onClick={() => navigate(`/schools/profile/${school.id}`)}
                    >
             
                      <span>Profile</span>
                    </DropdownItem>
                  </Dropdown> */}
                  </div>
                )}
              </div>
              <div className="">
                <p className="font-medium ">{school?.name}</p>
              </div>
            </div>
            {school.user.id == user.id ? (
              <>
                <div className="md:flex md:flex-row relative">
                  <div className="flex-1 grid md:grid-cols-2 mt-10 gap-5 p-2 md:pr-20">
                    <LargeOverviewCard
                      title={"Students"}
                      number={school?.students?.length}
                      text={
                        !school?.students?.length
                          ? "You have not added any student."
                          : false
                      }
                      Button={
                        !school?.students?.length ? (
                          <Button
                            size="sm"
                            to={`/schools/add-student/${school?.id}`}
                            text={"+ Add Student"}
                          />
                        ) : (
                          <Button
                            size="sm"
                            to={`/schools/students/${school?.id}`}
                            text={"View students"}
                          />
                        )
                      }
                    />
                    <LargeOverviewCard
                      title={"Teachers"}
                      number={school?.teacher_school_profiles?.length}
                      text={
                        !school?.teacher_school_profiles?.length
                          ? "You have not added any teacher."
                          : false
                      }
                      Button={
                        !school?.teacher_school_profiles?.length ? (
                          <Button
                            onClick={() =>
                              setModalStatus(() => ({
                                isOpen: true,
                                content: <InviteTeacher school={school} />,
                                title: "Invite Teacher",
                              }))
                            }
                            className=""
                            text={"Invite Teacher"}
                          />
                        ) : (
                          <Button
                            size="sm"
                            to={`/schools/teachers/${school?.id}`}
                            text={"View teachers"}
                          />
                        )
                      }
                    />
                  </div>
                  <div className="w-16 border-l border-gray-200 h-screen fixed right-0 top-36 pt-4 hidden md:block">
                    
                      <div className="gap-2 items-center justify-center flex flex-col ">
                        {tools.map((tool, idx) => (
                          <span className="group group-hover:text-teal-600 p-2 hover:bg-gray-200 rounded-lg cursor-pointer">
                            <tool.icon
                             className="text-gray-800 group-hover:text-teal-600"
                             size={20}
                              title={`${tool.title}`}
                              key={idx}
                              onClick={() => navigate(tool.url)}
                            />
                          </span>
                        ))}
                      
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-2">
                {" "}
                {school && !school?.unpaid_invoices ? (
                  teacherCampusProfiles?.length > 0 ? (
                    teacherCampusProfiles.length > 1 ? (
                      <div className="grid  md:grid-cols-2 gap-5">
                        {teacherCampusProfiles?.map((cp) => (
                          <CampusCard
                            key={cp.id}
                            campus={school.campuses.find(
                              (c) => c.id == cp.campus
                            )}
                            school={school}
                            is_admin={cp.is_admin}
                          />
                        ))}
                      </div>
                    ) : school.user.id == user.id ||
                      teacherCampusProfiles[0]?.is_admin ? (
                      <AdminCampusUI
                        campus={schoolProfiles
                          .find(
                            (school) =>
                              school.id == teacherCampusProfiles[0].school
                          )
                          .campuses.find(
                            (cp) => teacherCampusProfiles[0].campus
                          )}
                        school={school}
                        teacherCampusProfile={teacherCampusProfiles[0]}
                      />
                    ) : (
                      <TeacherCampusUI
                        school={school}
                        campus={schoolProfiles
                          .find(
                            (school) =>
                              school.id == teacherCampusProfiles[0].school
                          )
                          .campuses.find(
                            (cp) => teacherCampusProfiles[0].campus
                          )}
                        teacherCampusProfile={teacherCampusProfiles[0]}
                      />
                    )
                  ) : (
                    <>
                      <div className="text-center">
                        <p>You have not been added to a campus yet.</p>
                        <p>Contact School administrator</p>
                      </div>
                    </>
                  )
                ) : (
                  <InfoCard
                    status={"warning"}
                    message={
                      "Hello there!, it seems this school's subscription has expired. Kindly check with an Administrator and try again."
                    }
                  />
                )}
              </div>
            )}
          </>
        ) : (
          <NotFound />
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default School;
