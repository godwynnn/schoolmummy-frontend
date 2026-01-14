import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import {
  Book,
  Calculator,
  ChevronDown,
  ChevronUp,
  File,
  MessageCircle,
  Users2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
} from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import ChatContainer from "../../../components/ChatContainer";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useUserContext } from "../../../contexts/UserContext";
import TeacherAssignmentsList from "./assignment/TeacherAssignmentsList";
import ManageTests from "./cbt/ManageTests";
import Participants from "./components/Participants";
import ManageLessons from "./lesson/ManageLessons";

export default function Classroom() {
  const { ref: chatContianerUI, width: chatContainerUIWidth } =
    useResizeObserver();
  const params = useParams();
  const classId = params.clid;
  const { classroom, setClassroom } = useOutletContext();
  const { setIsLoading } = useLoadingContext();
  const navigate = useNavigate();
  const location = useLocation();
  const { setModalStatus } = useModalContext();
  const { user } = useUserContext();

  // --- tabs state initialized from URL (defaults to "chat") ---
  const query = new URLSearchParams(location.search);
  const initialTab = query.get("tab") || "chat";
  const [activeTab, setActiveTab] = useState(initialTab);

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

  // --- sync activeTab when URL changes (back/forward/refresh) ---
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const t = q.get("tab") || "chat";
    if (t !== activeTab) setActiveTab(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  const { ref, width } = useResizeObserver();

  const sidebarRef = useRef(null);

  const queryParams = new URLSearchParams(location.search);
  const tabFromUrl = queryParams.get("tab");

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const tools = useMemo(
    () => [
      {
        label: "Chat",
        value: "chat",
        icon: MessageCircle,
        content: (
          <ChatContainer
            classroom={classroom}
            chatUIWidth={chatContainerUIWidth}
          />
        ),
      },
      // {
      //   label: "Live",
      //   value: "live",
      //   icon: Video,
      //   content: <div>Live Classroom</div>,
      // },
      {
        label: "Lesson",
        value: "Lesson",
        icon: Book,
        content: <ManageLessons classroom={classroom} />,
      },
      {
        label: "Tests",
        value: "tests",
        icon: Calculator,
        content: <ManageTests classroom={classroom} />,
      },
      {
        label: "Assignments",
        value: "assignment",
        icon: File,
        content: <TeacherAssignmentsList classroom={classroom} />,
      },
      {
        label: "Participants",
        value: "participants",
        icon: Users2,
        content: (
          <Participants classroom={classroom} setClassroom={setClassroom} />
        ),
      },
    ],
    [classroom, chatContainerUIWidth]
  );

  /* ----------------------------- URL Sync ----------------------------- */
  useEffect(() => {
    if (tabFromUrl) {
      setActiveTab(tabFromUrl);
    } else {
      setActiveTab("overview");
    }
  }, [tabFromUrl]);

  const handleTabChange = (value) => {
    setActiveTab(value);
    navigate(`?tab=${value}`, { replace: false });
  };

  /* -------------------- Close menu on outside click -------------------- */
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleOutside = (e) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isMenuOpen]);

  return (
    <div className="flex flex-col relative ">
      <div className="flex flex-col  overflow-hidden" ref={ref}>
        <div className="fixed" style={{ width: width }}>
          {/* ============================ HEADER ============================ */}
          <div className="h-8 shrink-0 border-b border-gray-200 bg-white flex items-center justify-between px-3">
            <div className="flex items-center gap-2">
              {isMenuOpen ? (
                <span
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:bg-gray-200 cursor-pointer md:hidden h-7 bg-gray-200 flex items-center justify-center p-0 w-7 rounded-full"
                >
                  <ChevronUp size={20} strokeWidth={3} />
                </span>
              ) : (
                <span
                  onClick={() => setIsMenuOpen(true)}
                  className="hover:bg-gray-200 cursor-pointer md:hidden h-7 bg-gray-200 flex items-center justify-center p-0 w-7 rounded-full"
                >
                  <ChevronDown size={20} strokeWidth={3} />
                </span>
              )}
              <p className="font-medium text-gray-600 truncate">
                {classroom.name}
              </p>
            </div>
          </div>

          {/* ============================ BACKDROP ============================ */}
          {isMenuOpen && (
            <div
              className="fixed inset-0 bg-black/30 top-24 z-20 md:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
          )}

          {/* ============================ BODY ============================ */}
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            animate={false}
            orientation="vertical"
            className="flex flex-1 overflow-hidden"
          >
            {/* ============================ SIDEBAR ============================ */}

            <div className="md:w-55 overflow-x-hidden">
              <TabsHeader
                ref={sidebarRef}
                indicatorProps={{ className: "hidden" }}
                className={`
            bg-white border-r border-gray-200 gap-1 w-55 rounded-none
           z-30 overflow-y-auto h-[calc(100vh-4rem)]
            md:h-[calc(100vh-6rem)] overflow-x-hidden
            transform transition-transform top-24 md:top-auto px-0 md:pb-5 pb-15  duration-300 ease-in-out fixed
            ${
              isMenuOpen
                ? "translate-x-0"
                : "-translate-x-full md:translate-x-0"
            }
          `}
              >
                {tools.map(({ label, value, icon: Icon }) => (
                  <Tab
                    key={value}
                    value={value}
                    onClick={() => {
                      handleTabChange(value);
                      setIsMenuOpen(false);
                    }}
                    className="p-0 group relative flex flex-1 justify-start h-10 max-h-8"
                  >
                    <div
                      className={`
                    flex flex-1 gap-4 items-center p-2 px-4 border-l-4 w-55
                      cursor-pointer
                    ${
                      activeTab === value
                        ? "bg-gray-200 text-teal-600 border-l-teal-600"
                        : "text-gray-500 hover:bg-gray-200 border-transparent"
                    }
                  `}
                    >
                      <Icon
                        size={18}
                        className={`${
                          activeTab === value
                            ? "text-teal-600"
                            : "group-hover:text-teal-600"
                        }`}
                      />
                      <span className="text-sm mt-0.5 capitalize">{label}</span>
                    </div>
                  </Tab>
                ))}
              </TabsHeader>
            </div>

            {/* ============================ CONTENT ============================ */}
            <TabsBody
              className="flex-1 overflow-y-auto"
              animate={false}
              ref={chatContianerUI}
            >
              {tools.map(({ value, content }) => (
                <TabPanel
                  key={value}
                  value={value}
                  className="overflow-y-auto  h-[calc(100vh-6rem)]"
                >
                  {content}
                </TabPanel>
              ))}
            </TabsBody>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
