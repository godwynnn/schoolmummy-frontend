import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import useResizeObserver from "use-resize-observer";

export default function CustomVerticalTab({ title, tools, defaultTab }) {
  // --- tabs state initialized from URL (defaults to "questions") ---
  const query = new URLSearchParams(location.search);
  const navigate = useNavigate();

  const { ref, width } = useResizeObserver();

  const sidebarRef = useRef(null);

  const queryParams = new URLSearchParams(location.search);
  const tabFromUrl = queryParams.get("tab") || defaultTab || "";

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const initialTab = query.get("tab") || defaultTab || "";
  const [activeTab, setActiveTab] = useState(initialTab);

  // const [pageTitle, setPageTitle] = useState(`${title} / ${activeTab}`);
  // --- dropdown state & outside click handling ---
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    if (tabFromUrl) {
      setActiveTab(tabFromUrl);
    } else {
      setActiveTab(defaultTab);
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
    const t = q.get("tab") || defaultTab || "";
    if (t !== activeTab) setActiveTab(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  return (
    <div className="flex flex-col relative ">
      <div className="flex flex-col  overflow-hidden" ref={ref}>
        <div className="fixed" style={{ width: width }}>
          {/* ============================ HEADER ============================ */}

          <div className="flex items-center gap-2 justify-between h-8 shrink-0 px-3 border-b border-gray-200 bg-white ">
            <p className="flex items-center gap-1 md:w-auto w-[90%]">
              <span className="font-medium text-gray-500 capitalize text-sm flex items-center truncate text-truncate w-max max-w-[70%] md:max-w-full md:!truncate md:!text-truncate md:w-auto">
                {title}
              </span>
              <span className="font-medium text-gray-500 capitalize text-sm">{` / ${tools.find((tool) => tool.value == activeTab)?.label}`}</span>
            </p>
            <div>
              {isMenuOpen ? (
                <span
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:bg-gray-200 cursor-pointer md:hidden h-7 flex items-center justify-center p-0 w-7 rounded-full"
                >
                  <ChevronUp size={20} strokeWidth={3} />
                </span>
              ) : (
                <span
                  onClick={() => setIsMenuOpen(true)}
                  className="hover:bg-gray-200 cursor-pointer md:hidden h-7 flex items-center justify-center p-0 w-7 rounded-full"
                >
                  <ChevronDown size={20} strokeWidth={3} />
                </span>
              )}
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
            bg-white border-r border-gray-200 w-55 rounded-none
           z-30 overflow-y-auto h-[calc(100vh-4rem)]
            md:h-[calc(100vh-6rem)] overflow-x-hidden
            transform transition-transform top-24 md:top-auto px-0 md:pb-5 pb-30  duration-300 ease-in-out fixed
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
                    className="p-0 group relative flex flex-1 justify-start h-9 max-h-9 m-0"
                  >
                    <div
                      className={`
                    flex flex-1 gap-4 items-center p-2 px-4 border-l-4 w-55 h-9
                      cursor-pointer
                    ${
                      activeTab === value
                        ? "bg-sky-50 text-sky-800 border-l-sky-600"
                        : "text-gray-500 hover:bg-gray-100 border-transparent"
                    }
                  `}
                    >
                      <Icon
                        size={18}
                        className={`${
                          activeTab === value
                            ? "text-sky-800"
                            : "group-hover:text-sky-800"
                        }`}
                      />
                      <span className="text-sm mt-0.5 capitalize">{label}</span>
                    </div>
                  </Tab>
                ))}
              </TabsHeader>
            </div>

            {/* ============================ CONTENT ============================ */}
            <TabsBody className="flex-1 " animate={false}>
              {tools.map(({ value, content, removePadding, rightContent }) => (
                <TabPanel
                  key={value}
                  value={value}
                  className={`h-[calc(100vh-6rem)] overflow-y-auto } p-0`}
                >
                  <div className="flex flex-wrap gap-4 justify-between  items-center border-b-gray-200 p-2 px-4 border-b">
                    <p className="text-lg font-semibold">{`${tools.find((tool) => tool.value == activeTab)?.label}`}</p>
                    {rightContent && <div>{rightContent}</div>}
                  </div>
                  <div className={`${removePadding ? "p-0" : "p-2"}`}>
                    {content}
                  </div>
                </TabPanel>
              ))}
            </TabsBody>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
