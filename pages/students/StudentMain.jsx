import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import {
  Calculator,
  ChartColumn,
  ChevronDown,
  FileBarChart2,
  School2,
  Users2,
  X
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import { useClassroomContext } from "../../contexts/sms/schools/ClassroomsContext";
import { useUserContext } from "../../contexts/UserContext";
import Classrooms from "./classroom/Classrooms";
import Dashboard from "./Dashboard";
import Mock from "./mock/Mock";
import Reports from "./Reports";
import Schools from "./school/Schools";

export default function StudentMain() {
  const { classrooms } = useClassroomContext();
  const { user } = useUserContext();
  const { ref, width } = useResizeObserver();
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarRef = useRef(null);

  const queryParams = new URLSearchParams(location.search);
  const tabFromUrl = queryParams.get("tab");

  const [activeTab, setActiveTab] = useState(tabFromUrl || "overview");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /* ----------------------------- Tabs Config ----------------------------- */
  const tools = useMemo(
    () => [
      {
        label: "Overview",
        value: "overview",
        icon: ChartColumn,
        content: <Dashboard />,
      },
      {
        label: "Mock",
        value: "mock",
        icon: Calculator,
        content: <Mock />,
      },
      {
        label: "Schools",
        value: "schools",
        icon: School2,
        content: <Schools />,
      },
      {
        label: "Classrooms",
        value: "classrooms",
        icon: Users2,
        content: <Classrooms />,
      },

      {
        label: "Reports",
        value: "reports",
        icon: FileBarChart2,
        content: <Reports />,
      },
    ],
    []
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

  document.title = `Student area - SchoolMummy`;

  return (
    <div className="flex flex-col  overflow-hidden" ref={ref}>
      <div className="fixed" style={{ width: width }}>
        {/* ============================ HEADER ============================ */}
        <div className="h-8 shrink-0 border-b border-gray-200 bg-white flex items-center justify-between px-3">
          <div className="flex items-center gap-2">
            <span
              onClick={() => setIsMenuOpen(true)}
              className="hover:bg-gray-200 cursor-pointer lg:hidden h-7 bg-gray-200 flex items-center justify-center p-0 w-7 rounded-full"
            >
              <ChevronDown size={20} strokeWidth={3} />
            </span>
            <p className="font-medium text-gray-600 truncate">Student Area</p>
          </div>
        </div>

        {/* ============================ BACKDROP ============================ */}
        {isMenuOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-20 md:hidden"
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
            transform transition-transform top-16 md:top-auto px-0 md:pb-5 pb-15  duration-300 ease-in-out fixed
            ${
              isMenuOpen
                ? "translate-x-0"
                : "-translate-x-full md:translate-x-0"
            }
          `}
            >
              {" "}
              <div className="flex items-center justify-end md:hidden mb-5">
                <span
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:bg-gray-200 cursor-pointer lg:hidden h-7 bg-gray-100 flex items-center justify-center p-0 w-7 rounded-full"
                >
                  <X size={20} strokeWidth={3} />
                </span>
              </div>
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

          <TabsBody className="flex-1 overflow-y-auto p-2" animate={false}>
            {tools.map(({ value, content }) => (
              <TabPanel
                key={value}
                value={value}
                className="overflow-y-auto p-2  h-[calc(100vh-6rem)]"
              >
                {content}
              </TabPanel>
            ))}
          </TabsBody>
        </Tabs>
      </div>
    </div>
  );
}
