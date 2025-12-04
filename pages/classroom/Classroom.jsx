import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { File, MessageCircle, Users2, Video } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import ChatContainer from "../../components/ChatContainer";
import CircularLoading from "../../components/CircularLoading";
import NotFound from "../../components/NotFound";
import { useSchoolsContext } from "../../contexts/business/school/schoolsContext";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { useUserContext } from "../../contexts/UserContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import StudentAssignmentsList from "../students/classroom/StudentAssignmentsList";
import Participants from "./components/Participants";
import StudentClassDropdown from "./components/StudentClassDropdown";
import TeacherClassDropdown from "./components/TeacherClassDropdown";
import JoinClassroom from "./JoinClassroom";
import TeacherAssignmentsList from "./teacher/TeacherAssignmentsList";

export default function Classroom() {
  const { setConfirmStatus } = useConfirmContext();

  const { ref: chatUI, width: chatUIWidth } = useResizeObserver();
  const { ref: chatContianerUI, width: chatContainerUIWidth } =
    useResizeObserver();
  const params = useParams();
  const classId = params.clid;
  const [classroom, setClassroom] = useState(null);
  const { setIsLoading } = useLoadingContext();
  const navigate = useNavigate();
  const location = useLocation();
  const { setModalStatus } = useModalContext();
  const { user } = useUserContext();

  // --- tabs state initialized from URL (defaults to "chat") ---
  const query = new URLSearchParams(location.search);
  const initialTab = query.get("tab") || "chat";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isMember, setIsMember] = useState(false);
  const { schools } = useSchoolsContext();

  useEffect(() => {
    if (classroom) {
      setIsAdmin(
        user.id == classroom.user.id ||
          classroom.admins.find((admin) => admin.id == user.id)
      );
      setIsMember(
        user.id == classroom.user.id ||
          classroom.admins.find((admin) => admin.id == user.id) ||
          classroom.participants.find((participant) => participant.id == user.id) ||
          classroom.students.find((student) => student.user.id == user.id) ||
          classroom.teachers.find((teacher) => teacher.user.id == user.id)
      );
    }
  }, [classroom]);

  // --- dropdown state & outside click handling ---
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    const onDocClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  // --- fetch classroom (keeps your original API call) ---
  useEffect(() => {
    if (classId && setIsLoading) {
      submitRequest({
        url: "/classroom/classroom",
        method: "GET",
        params: { classroom_id: classId },
        setIsLoading,
        onSuccess: (response) => {
          setClassroom(() => response.classroom);
        },
        onError: (err) => {
          setClassroom("");
          toastMessage("error", err?.error || "Failed to load classroom");
        },
      });
    }
  }, [classId, setIsLoading]);

  // --- sync activeTab when URL changes (back/forward/refresh) ---
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const t = q.get("tab") || "chat";
    if (t !== activeTab) setActiveTab(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  // --- handle tab click: navigate to set query param (pushes history) ---
  const handleTabChange = (value) => {
    if (value === activeTab) return;
    navigate(`${location.pathname}?tab=${value}`, { replace: false });
    // do not setActiveTab here — location.search change will update state
  };

  // --- invite handler (simple prompt example, replace with modal as needed) ---
  const handleInvite = async () => {
    const email = window.prompt("Enter participant email to invite:");
    if (!email) return;
    await submitRequest({
      url: "/classroom/invite-participant",
      method: "POST",
      data: { classroom_id: classId, email },
      setIsLoading,
      onSuccess: () => {
        toastMessage("success", "Invitation sent");
      },
      onError: (err) => {
        toastMessage("error", err?.error || "Invite failed");
      },
    });
    setMenuOpen(false);
  };

  // --- delete handler ---
  const handleDelete = async () => {
    const ok = window.confirm(
      "Are you sure you want to delete this classroom?"
    );
    if (!ok) return;
    await submitRequest({
      url: "/classroom/delete",
      method: "DELETE",
      data: { classroom_id: classId },
      setIsLoading,
      onSuccess: () => {
        toastMessage("success", "Classroom deleted");
        navigate("/business/classrooms"); // adjust target as needed
      },
      onError: (err) => {
        toastMessage("error", err?.error || "Delete failed");
      },
    });
    setMenuOpen(false);
  };

  const [tabsData, setTabsData] = useState([]);

  useEffect(() => {
    if (classroom) {
      setTabsData([
        {
          label: "Chat",
          value: "chat",
          Icon: MessageCircle,
          content: (
            <ChatContainer classroom={classroom} chatUIWidth={chatUIWidth} />
          ),
        },
        {
          label: "Live",
          value: "live",
          Icon: Video,
          content: <div>Live Classroom</div>,
        },
        {
          label: "Assignments",
          value: "assignment",
          Icon: File,
          content:
            classroom?.user.id == user?.id ? (
              <TeacherAssignmentsList classroom={classroom} />
            ) : (
              <StudentAssignmentsList classroom={classroom} />
            ),
        },
        {
          label: "Participants",
          value: "participants",
          Icon: Users2,
          content: (
            <Participants classroom={classroom} setClassroom={setClassroom} />
          ),
        },
      ]);
    }
  }, [classroom]);

  console.log(classroom)
  return classroom != null ? (
    classroom ? (
      isMember ? (
        <section className="h-screen overflow-hidden" ref={chatContianerUI}>
          <div className="flex flex-col relative ">
            <div
              className="fixed h-9 flex items-center z-10 "
              style={{ width: chatContainerUIWidth }}
            >
              <div className="flex-1 p-2">
                <div className="flex  items-center justify-between ">
                  <div>
                    <div className="font-medium text-xs text-gray-600">
                      {classroom?.name}
                    </div>
                  </div>
                  {isAdmin ? (
                    <TeacherClassDropdown
                      classroom={classroom}
                      setClassroom={setClassroom}
                    />
                  ) : (
                    <StudentClassDropdown classroom={classroom} />
                  )}
                </div>
              </div>
            </div>
            {tabsData ? (
              <div
                style={{ width: chatContainerUIWidth }}
                className="mt-9  fixed "
              >
                <Tabs
                  key={activeTab}
                  value={activeTab}
                  className={
                    "flex flex-col w-full mt-0 border-t border-gray-200 "
                  }
                >
                  <div className="w-full md:block z-50 relative overflow-hidden">
                    <TabsHeader
                      className="rounded-none  border-gray-200 bg-white border-b p-1 flex flex-row gap-1 w-full"
                      indicatorProps={{
                        className:
                          "bg-transparent shadow-none rounded-none w-full",
                      }}
                    >
                      {tabsData.map(({ label, value, Icon }) => (
                        <Tab
                          key={value}
                          value={value}
                          onClick={() => handleTabChange(value)}
                          className={`${
                            activeTab === value
                              ? "text-teal-600 font-medium"
                              : "text-gray-700"
                          } text-sm p-2 w-full flex flex-col items-center text-gray-500 justify-center hover:bg-gray-100 group  rounded-lg cursor-pointer`}
                        >
                          <div
                            className=" flex md:hidden flex-col items-center justify-center"
                            title={label}
                          >
                            <span className="">
                              <Icon
                                className={`${
                                  activeTab === value
                                    ? "text-teal-600 font-medium"
                                    : "text-gray-500"
                                } text-gray-500 group-hover:text-teal-600`}
                                size={15}
                              />
                            </span>
                            <span
                              className={`${
                                activeTab === value
                                  ? "text-teal-600 font-medium"
                                  : "text-gray-500"
                              } text-[10px] group-hover:text-teal-600`}
                            >
                              {(label || label).slice(0, 15)}
                            </span>
                          </div>
                          <div
                            className=" hidden flex-col items-center justify-center md:flex"
                            title={label}
                          >
                            <span className="">
                              <Icon
                                className={`${
                                  activeTab === value
                                    ? "text-teal-600 font-medium"
                                    : "text-gray-500"
                                } text-gray-500 group-hover:text-teal-600`}
                                size={20}
                              />
                            </span>
                            <span
                              className={`${
                                activeTab === value
                                  ? "text-teal-600 font-medium"
                                  : "text-gray-500"
                              } text-xs group-hover:text-teal-600`}
                            >
                              {(label || label).slice(0, 15)}
                            </span>
                          </div>
                        </Tab>
                      ))}
                    </TabsHeader>
                  </div>

                  <div className="flex-1" ref={chatUI}>
                    <TabsBody>
                      {tabsData.map(({ value, content }) => (
                        <TabPanel key={value} value={value} className="p-0">
                          {content}
                        </TabPanel>
                      ))}
                    </TabsBody>
                  </div>
                </Tabs>
              </div>
            ) : (
              <CircularLoading />
            )}
          </div>
        </section>
      ) : (
        <JoinClassroom classroom={classroom} setClassroom={setClassroom} />
      )
    ) : (
      <NotFound />
    )
  ) : (
    <CircularLoading />
  );
}
