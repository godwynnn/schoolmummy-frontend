import { DeleteOutline, MoreVertOutlined, Task } from "@mui/icons-material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { Link, useParams, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import { Button, Dropdown, DropdownItem } from "flowbite-react";
import { useModalContext } from "../../contexts/ModalContext";
import InviteParticipants from "./components/InviteParticipants";
import ClassroomContainer from "../../components/ClassroomContainer";
import useResizeObserver from "use-resize-observer";
import { useUserContext } from "../../contexts/UserContext";
import JoinClassroom from "./components/JoinClassroom";
import Participants from "./components/Participants";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import NotFound from "../../components/NotFound";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";

export default function Classroom() {
  const { setConfirmStatus } = useConfirmContext();

  const params = useParams();
  const classId = params.clid;
  const [classroom, setClassroom] = useState(null);
  const { setIsLoading } = useLoadingContext();
  const navigate = useNavigate();
  const location = useLocation();
  const { setModalStatus } = useModalContext();
  const { user } = useUserContext();
  const { setSnackBarContext } = useSnackBarContext();

  // --- tabs state initialized from URL (defaults to "messages") ---
  const query = new URLSearchParams(location.search);
  const initialTab = query.get("tab") || "messages";
  const [activeTab, setActiveTab] = useState(initialTab);
  const { schoolProfiles } = useSchoolProfilesContext();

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

  document.title = `${classroom?.name || "Classroom"} - SchoolMummy`;

  // --- fetch classroom (keeps your original API call) ---
  useEffect(() => {
    submitRequest({
      url: "/classroom/classroom",
      method: "GET",
      params: { classroom_id: classId },
      setIsLoading,
      onSuccess: (response) => {
        setClassroom(() => response.classroom);
      },
      onError: (err) => {
        toastMessage("error", err?.error || "Failed to load classroom");
      },
    });
  }, [classId, setIsLoading]);

  // --- sync activeTab when URL changes (back/forward/refresh) ---
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const t = q.get("tab") || "messages";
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
        navigate("/e-classrooms"); // adjust target as needed
      },
      onError: (err) => {
        toastMessage("error", err?.error || "Delete failed");
      },
    });
    setMenuOpen(false);
  };

  const tabsData = [
    {
      label: "Messages",
      value: "messages",
      content: <ClassroomContainer classroom={classroom} />,
    },
    {
      label: "Participants",
      value: "participants",
      content: (
        <Participants classroom={classroom} setClassroom={setClassroom} />
      ),
    },
    // {
    //   label: "Resources",
    //   value: "resources",
    //   content: (
    //     <div>
    //       <p className="text-sm text-gray-600">
    //         Files, links and attachments for this classroom
    //       </p>
    //     </div>
    //   ),
    // },
  ];
  const submitDeleteClassroom = () => {
    submitRequest({
      url: "/classroom/classrooms",
      method: "DELETE",
      data: { classroom_id: classroom.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Classroom deleted",
          }));
          navigate("/e-classrooms");
        }
      },
      onError: (err) => {
        toastMessage(
          "error",
          err?.error || "An error occured. Try again later"
        );
      },
    });
  };
  const { ref: chatUI, width: chatUIWidth } = useResizeObserver();

  return classroom != null ? (
    classroom ? (
      user.id == classroom.user.id ||
      classroom.participants.find(
        (participant) => participant.id == user.id
      ) ? (
        <section className="h-screen overflow-hidden bg-gray-900" ref={chatUI}>
          <>
            <div
              className="md:p-2 p-2 fixed z-10"
              style={{ width: chatUIWidth }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-lg font-semibold text-teal-200">
                    {classroom?.name}
                  </div>
                </div>
                {classroom.user.id == user.id && (
                  <div className="flex items-center gap-2">
                    <Dropdown
                      label={
                        <Button
                          outline
                          className="cursor-pointer border-0 hover:bg-gray-100 hover:text-black h-8 w-8 rounded-full p-0"
                        >
                          <MoreVertOutlined
                            fontSize="small"
                            className="text-gray-400"
                          />
                        </Button>
                      }
                      arrowIcon={false}
                      inline
                    >
                      <DropdownItem
                        className="flex items-center gap-2"
                        onClick={() =>
                          setModalStatus(() => ({
                            isOpen: true,
                            content: (
                              <InviteParticipants
                                classroom={classroom}
                                schoolProfiles={schoolProfiles}
                                setClassroom={setClassroom}
                              />
                            ),
                            title: "Invite Participants",
                          }))
                        }
                      >
                        <PersonAddIcon sx={{ fontSize: 20 }} />
                        <span>Invite</span>
                      </DropdownItem>
                      <DropdownItem
                        className="flex items-center gap-2"
                        onClick={() =>
                          setConfirmStatus(() => ({
                            onAccept: submitDeleteClassroom,
                            isOpen: true,
                            title:
                              "Are you sure you want to delete this classroom?",
                            message: (
                              <p>
                                This classroom will be permanently deleted. This
                                action cannot be undone.
                              </p>
                            ),
                            status: "danger",
                          }))
                        }
                      >
                        <DeleteOutline sx={{ fontSize: 20, color: "red" }} />
                        <span>Delete</span>
                      </DropdownItem>
                    </Dropdown>
                  </div>
                )}
              </div>
            </div>

            <div
              className="mt-10 fixed overflow-hidden"
              style={{ width: chatUIWidth }}
            >
              <Tabs key={activeTab} value={activeTab}>
                <TabsHeader
                  className="rounded-none border-b border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-5"
                  indicatorProps={{
                    className:
                      "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none",
                  }}
                >
                  {tabsData.map(({ label, value }) => (
                    <Tab
                      key={value}
                      value={value}
                      onClick={() => handleTabChange(value)}
                      className={`${
                        activeTab === value ? "text-teal-400" : "text-white"
                      } w-max text-sm p-2`}
                    >
                      {label}
                    </Tab>
                  ))}
                </TabsHeader>

                <TabsBody>
                  {tabsData.map(({ value, content }) => (
                    <TabPanel key={value} value={value} className="p-0">
                      {content}
                    </TabPanel>
                  ))}
                </TabsBody>
              </Tabs>
            </div>
          </>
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
