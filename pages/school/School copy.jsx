import { SettingsOutlined } from "@mui/icons-material";
import {
    Building2,
    CalendarDays,
    FileQuestion,
    Footprints,
    GitBranch,
    GraduationCap,
    History,
    IdCard,
    NotebookText,
    School2,
    Settings,
    Users,
    UserStar,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
    Link,
    useLocation,
    useNavigate,
    useOutletContext,
    useParams,
} from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import InfoCard from "../../components/InfoCard";
import LargeOverviewCard from "../../components/LargeOverviewCard";
import NotFound from "../../components/NotFound";
import { useModalContext } from "../../contexts/ModalContext";
import { useUserContext } from "../../contexts/UserContext";
import { submitRequest } from "../../utils/submitRequest";
import AddStudent from "./AddStudent";
import AdminCampusUI from "./components/AdminCampusUI";
import CampusCard from "./components/CampusCard";
import InviteTeacher from "./components/InviteTeacher";
import TeacherCampusUI from "./components/TeacherCampusUI";
import Teachers from "./components/Teachers";

function School() {
  const { ref } = useResizeObserver();
  const { school, setSchool } = useOutletContext();

  const { user } = useUserContext();
  const params = useParams();
  const schoolId = params.sid;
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
    if (school) {
      submitRequest({
        url: "/academy/school/teacher/campus-profiles",
        params: {
          school_id: school.id,
        },
        method: "GET",
        onSuccess: (res) => {
          if (res.status == "success") {
            setTeacherCampusProfiles(() => res.profiles);
          } else setTeacherCampusProfiles(false);
        },
        onError: (res) => {
          setTeacherCampusProfiles(false);
        },
      });
    }
  }, [school]);

  document.title = `${school?.name || ""} - SchoolMummy`;
  const tools = [
    {
      title: "Students",
      color: "border-green-200",
      icon: Users,
      url: `/business/schools/students/${schoolId}`,
      desc: "Teachers manager - add and remove classes",
    },
    {
      title: "Teachers",
      color: "border-green-200",
      icon: UserStar,
      url: `/business/schools/teachers/${schoolId}`,
      desc: "Teachers manager - add and remove classes",
    },
    {
      title: "Attendance",
      color: "border-green-200",
      icon: Footprints,
      url: `/business/schools/${schoolId}/manage/attendance/`,
      desc: "Teachers manager - add and remove classes",
    },
    {
      title: `${school?.academic_class_name || "Classes"}`,
      color: "border-green-200",
      icon: School2,
      url: `/business/schools/manage/${school?.academic_class_name}/${schoolId}`,
      desc: `${
        school?.academic_class_name || "Class"
      } manager - add and remove ${school?.academic_class_name || "classes"} `,
    },
    {
      title: "Faculties",
      color: "border-green-200",
      icon: GraduationCap,
      url: `/business/schools/manage/faculties/${schoolId}`,
      desc: "Faculties manager - add and remove faculties",
    },
    {
      title: "Departments",
      color: "border-green-200",
      icon: GitBranch,
      url: `/business/schools/manage/departments/${schoolId}`,
      desc: "Departments manager - add and remove departments",
    },
    {
      title: "Subjects",
      color: "border-purple-200",
      icon: NotebookText,
      url: `/business/schools/subjects/${schoolId}`,
      desc: "Subjects manager - add and remove subjects",
    },
    {
      title: "Sessions",
      color: "border-purple-200",
      icon: CalendarDays,
      url: `/business/schools/sessions/${schoolId}`,
      desc: "Sessions manager - add and remove session",
    },
    {
      title: "Cycles",
      label: "Academic Cycles",
      color: "border-purple-200",
      icon: History,
      url: `/business/schools/academic-cycles/${schoolId}`,
      desc: "Academic cycles manager - add and remove terms/semesters",
    },
    {
      title: "Campuses",
      color: "border-purple-200",
      icon: Building2,
      url: `/business/schools/campuses/${schoolId}`,
      desc: "Campuses manager - add and remove campuses, etc",
    },
    {
      title: "Test Types",
      color: "border-purple-200",
      icon: FileQuestion,
      url: `/business/schools/tests/${schoolId}`,
      desc: "Tests manager - add and remove test types like tests, exams etc",
    },
    {
      title: "ID Cards",
      color: "border-purple-200",
      icon: IdCard,
      url: `/business/schools/${schoolId}/manage/cards`,
      desc: "ID manager - View and download teacher and student ID cards",
    },
    {
      title: "Profile",
      color: "border-gray-200",
      icon: Settings,
      url: `/business/schools/profile/${schoolId}`,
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
            <div className="border-b border-gray-200 p-2 pb-1 bg-white z-10 relative">
              <div className="flex flex-row justify-between items-center flex-wrap">
                {/* <div>
                  <span className="text-gray-500 text-xs">School</span>
                </div> */}
                <div className="">
                  <p className="font-medium  text-sm ">{school?.name}</p>
                </div>{" "}
                {school.user.id == user.id && (
                  <div title={"Manage"} className="inline md:hidden">
                    <Link
                      to={`/business/schools/manage/${school.id}`}
                      className="flex flex-row gap-2 items-center p-2 px-3 rounded-xl hover:bg-teal-50"
                    >
                      <SettingsOutlined fontSize="small" title={"Manage"} />{" "}
                      <span className="hidden md:inline text-sm">Manage</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
            {school.user.id == user.id ? (
              <div className="md:flex md:flex-row">
                <div className="w-24 hidden md:block relative">
                  <div className="w-24 border-r border-gray-200  fixed h-screen pb-28">
                    <div className="items-center justify-center flex flex-col p-1 h-full overflow-y-auto ">
                      {tools.map((tool, idx) => (
                        <div
                          onClick={() => navigate(tool.url)}
                          className="flex flex-col items-center text-gray-500 justify-center hover:bg-gray-200 group h-12 w-full rounded-lg cursor-pointer"
                          title={tool.title}
                        >
                          <span className="hover:bg-gray-200">
                            <tool.icon
                              className="text-gray-500 group-hover:text-teal-600"
                              size={15}
                              key={idx}
                            />
                          </span>
                          <span className="text-[10px] group-hover:text-teal-600">
                            {(tool.title || tool.label).slice(0, 10)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex-1 grid border-gray-200 md:grid-cols-2 gap-5 p-2">
                  <LargeOverviewCard
                    title={"Students"}
                    number={school?.student_school_profiles?.length}
                    text={
                      !school?.student_school_profiles?.length
                        ? "You have not added any student."
                        : false
                    }
                    Button={
                      !school?.student_school_profiles?.length ? (
                        <Button
                          onClick={() =>
                            setModalStatus(() => ({
                              isOpen: true,
                              content: <AddStudent school={school} />,
                              title: "Add Student",
                            }))
                          }
                          text={"Add student"}
                        />
                      ) : (
                        <Button
                          size="sm"
                          to={`/business/schools/students/${school?.id}`}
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
                          to={`/business/schools/teachers/${school?.id}`}
                          text={"View teachers"}
                        />
                      )
                    }
                  />
                </div>
              </div>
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
                        campus={schools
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
                        campus={schools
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
