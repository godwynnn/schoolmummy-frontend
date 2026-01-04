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
  FileBarChart2,
  PanelsTopLeftIcon,
  School2,
  Users2
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import { useClassroomContext } from "../../contexts/business/schools/ClassroomsContext";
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
        <div className="h-14 shrink-0 border-b border-gray-200 bg-white flex items-center justify-between px-3">
          <div className="flex items-center gap-2">
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
              onClick={() => setIsMenuOpen(true)}
            >
              <PanelsTopLeftIcon size={18} />
            </button>
            <p className="font-medium text-sm truncate">Student Area</p>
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

          <div className=" md:w-22 overflow-x-hidden">
            <TabsHeader
              ref={sidebarRef}
              indicatorProps={{ className: "hidden" }}
              className={`bg-white border-r border-gray-200 gap-1 w-22 rounded-none
    z-30 overflow-y-auto
    h-[calc(100vh-7.5rem)]
    transform transition-transform duration-300 ease-in-out fixed
    ${
      isMenuOpen
        ? "translate-x-0 top-16 h-[calc(100vh-4rem)]"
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
                  className="p-0 group relative h-auto"
                >
                  <div
                    className={`
                    flex flex-col items-center justify-center p-2
                     w-18 rounded-lg cursor-pointer
                    ${
                      activeTab === value
                        ? "bg-gray-200 text-teal-600"
                        : "text-gray-500 hover:bg-gray-200"
                    }
                  `}
                  >
                    <Icon
                      size={15}
                      className={`${
                        activeTab === value
                          ? "text-teal-600"
                          : "group-hover:text-teal-600"
                      }`}
                    />
                    <span className="text-[10px] mt-0.5">{label}</span>
                  </div>
                </Tab>
              ))}
            </TabsHeader>
          </div>

          {/* ============================ CONTENT ============================ */}

          <TabsBody className="flex-1 overflow-y-auto" animate={false}>
            {tools.map(({ value, content }) => (
              <TabPanel
                key={value}
                value={value}
                className="overflow-y-auto p-2  h-[calc(100vh-7.5rem)]"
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
