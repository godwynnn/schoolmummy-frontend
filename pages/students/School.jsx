import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { File, MessageCircle, Users2, Video } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";

import CircularLoading from "../../components/CircularLoading";
import NotFound from "../../components/NotFound";
import { useStudentSchoolsContext } from "../../contexts/student/StudentSchoolsContext";
import { useUserContext } from "../../contexts/UserContext";

import ChatContainer from "../school/components/ChatContainer";
import Participants from "./components/Participants";
import StudentAssignmentsList from "./components/StudentAssignmentsList";
import StudentClassDropdown from "./components/StudentClassDropdown";

export default function StudentSchool() {
  const { ref: chatUI, width: chatUIWidth } = useResizeObserver();
  const { ref: containerRef, width: containerWidth } = useResizeObserver();

  const { schoolProfiles } = useStudentSchoolsContext();

  const params = useParams();
  const profileId = params.spid;

  const [schoolProfile, setSchoolProfile] = useState(null);
  const [school, setSchool] = useState(null);

  const { user } = useUserContext();
  const navigate = useNavigate();
  const location = useLocation();

  // Tabs
  const query = new URLSearchParams(location.search);
  const initialTab = query.get("tab") || "chat";
  const [activeTab, setActiveTab] = useState(initialTab);

  // 1. Load the student's SCHOOL-PROFILE from context
  useEffect(() => {
    if (!schoolProfiles?.length || !profileId) return;

    const profile = schoolProfiles.find(
      (p) => String(p.id) === String(profileId)
    );

    if (profile) {
      setSchoolProfile(profile);
      setSchool(profile.school); // school object is inside the profile
    } else {
      setSchoolProfile("");
      setSchool("");
    }
  }, [schoolProfiles, profileId]);

  // Keep active tab in sync with URL
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const tab = q.get("tab") || "chat";
    if (tab !== activeTab) setActiveTab(tab);
  }, [location.search]);

  const handleTabChange = (value) => {
    if (value !== activeTab) {
      navigate(`${location.pathname}?tab=${value}`);
    }
  };

  // Student validation (must belong to the school)
  const isStudentMember =
    school &&
    school.students &&
    school.students.some((s) => s.user.id === user.id);

  const [tabsData, setTabData] = useState(null);

  useEffect(() => {
    if (schoolProfile) {
      setTabData([
        {
          label: "Chat",
          value: "chat",
          Icon: MessageCircle,
          content: <ChatContainer school={school} chatUIWidth={chatUIWidth} />,
        },
        {
          label: "Live",
          value: "live",
          Icon: Video,
          content: <div>Live Session</div>,
        },
        {
          label: "Assignments",
          value: "assignment",
          Icon: File,
          content: <StudentAssignmentsList school={school} />,
        },
        {
          label: "Participants",
          value: "participants",
          Icon: Users2,
          content: (
            <Participants profile={schoolProfile} setSchool={setSchool} />
          ),
        },
      ]);
    }
  }, [schoolProfile]);

  // ===============================
  //          RENDER LOGIC
  // ===============================
  if (schoolProfile === null || school === null) {
    return <CircularLoading />;
  }

  if (schoolProfile === "" || school === "") {
    return <NotFound />;
  }

  return (
    <section className="h-screen overflow-hidden" ref={containerRef}>
      <div className="flex flex-col relative">
        {/* Header */}
        <div
          className="fixed h-9 flex items-center z-10 bg-white"
          style={{ width: containerWidth }}
        >
          <div className="flex-1 p-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-xs text-gray-600">
                  {school?.name}
                </div>
              </div>
              <StudentClassDropdown school={school} />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-9 fixed" style={{ width: containerWidth }}>
          {tabsData ? (
            <Tabs value={activeTab}>
              <TabsHeader
                className="rounded-none border-b bg-white border-gray-200 p-1 flex gap-1 w-full"
                indicatorProps={{
                  className: "bg-transparent shadow-none rounded-none w-full",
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
                    } text-sm p-2 w-full flex flex-col items-center hover:bg-gray-100 rounded-lg cursor-pointer`}
                  >
                    <Icon
                      size={20}
                      className={
                        activeTab === value ? "text-teal-600" : "text-gray-500"
                      }
                    />
                    <span className="text-xs">{label}</span>
                  </Tab>
                ))}
              </TabsHeader>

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
          ) : (
            <CircularLoading />
          )}
        </div>
      </div>
    </section>
  );
}
