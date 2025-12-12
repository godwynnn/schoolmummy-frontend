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

import CircularLoading from "../../../components/CircularLoading";
import NotFound from "../../../components/NotFound";
import { useUserContext } from "../../../contexts/UserContext";
import { useTeacherSchoolProfilesContext } from "../../../contexts/teacher/TeacherSchoolProfilesContext";

import ChatContainer from "../../school/components/ChatContainer";
import Participants from "../components/Participants";
import StudentAssignmentsList from "../components/StudentAssignmentsList";
import StudentClassDropdown from "../components/StudentClassDropdown";

export default function TeacherSchool() {
  const { ref: chatUI } = useResizeObserver();
  const { ref: containerRef, width: containerWidth } = useResizeObserver();

  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const params = useParams();

  const classProfileId = params.cpid;
  const schoolProfileId = params.spid;
  console.log(classProfileId)
  const [classProfile, setClassProfile] = useState(null);
  const [school, setSchool] = useState(null);

  const { user } = useUserContext();
  const navigate = useNavigate();
  const location = useLocation();

  console.log(classProfile)
  // Tabs (URL controlled)
  const query = new URLSearchParams(location.search);
  const initialTab = query.get("tab") || "chat";
  const [activeTab, setActiveTab] = useState(initialTab);

  // ===============================
  //   Load classProfile + school
  // ===============================
  useEffect(() => {
    if (!teacherSchoolProfiles) return; // still loading

    let selectedClass = null;
    let selectedSchool = null;

    // Case 1: ClassProfileId exists (direct classroom route)
    if (classProfileId) {
      for (const tsp of teacherSchoolProfiles) {
        const foundClass = tsp.class_profiles?.find(
          (cp) => String(cp.id) === String(classProfileId)
        );
        if (foundClass) {
          selectedClass = foundClass;
          selectedSchool = foundClass.school_class?.school || null;
          break;
        }
      }
    }

    // Case 2: schoolProfileId exists, classProfileId missing
    if (!selectedClass && schoolProfileId) {
      const schoolProfile = teacherSchoolProfiles.find(
        (tsp) => String(tsp.id) === String(schoolProfileId)
      );

      if (schoolProfile) {
        const classes = schoolProfile.class_profiles || [];

        if (classes.length === 1) {
          // auto-select the only class
          selectedClass = classes[0];
          selectedSchool = classes[0].school_class?.school || null;

          // update URL with the classProfileId
          navigate(
            `/teacher-workspace/school/${schoolProfileId}/class/${classes[0].id}?tab=${activeTab}`,
            { replace: true }
          );
        } else if (classes.length > 1) {
          // teacher has multiple classes in this school → must choose
          setClassProfile("");
          return;
        }
      }
    }

    if (selectedClass) {
      setClassProfile(selectedClass);
      setSchool(selectedSchool);
    } else {
      setClassProfile("");
      setSchool("");
    }
  }, [teacherSchoolProfiles, schoolProfileId, classProfileId]);

  // Sync active tab with URL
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

  const [tabsData, setTabsData] = useState(null);

  // Initialize tab content once classProfile loads
  useEffect(() => {
    if (classProfile && containerWidth) {
      setTabsData([
        {
          label: "Chat",
          value: "chat",
          Icon: MessageCircle,
          content: (
            <ChatContainer
              isAdmin={false}
              profile={classProfile}
              chatUIWidth={containerWidth}
            />
          ),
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
          content: <StudentAssignmentsList profile={classProfile} />,
        },
        {
          label: "Students",
          value: "students",
          Icon: Users2,
          content: (
            <Participants profile={classProfile} setSchool={setSchool} />
          ),
        },
      ]);
    }
  }, [classProfile, containerWidth]);

  // ===============================
  //          RENDER LOGIC
  // ===============================
  if (classProfile === null || school === null) {
    return <CircularLoading />;
  }

  // Means: no matching class, no auto-select possible
  if (classProfile === "") {
    return (
      <div className="p-8 text-center">
        <p className="text-sm text-gray-600">
          Select a class under this school.
        </p>
      </div>
    );
  }

  if (school === "") {
    return <NotFound />;
  }

  return (
    <section ref={containerRef}>
      <div className="flex flex-col relative">
        {/* Header */}
        <div
          className="fixed h-9 flex items-center border-b border-gray-200 z-10 bg-white"
          style={{ width: containerWidth }}
        >
          <div className="flex-1 p-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-xs text-gray-600">
                  {classProfile.school_class.name} - {school?.name}
                </div>
              </div>

              <StudentClassDropdown school={school} />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-9" style={{ width: containerWidth }}>
          {tabsData ? (
            <Tabs value={activeTab}>
              <TabsHeader
                className="rounded-none border-b bg-white fixed z-3 border-gray-200 p-1 flex gap-1 w-full"
                style={{ width: containerWidth }}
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
                    } text-sm p-1 w-full hover:bg-gray-100 rounded-lg cursor-pointer`}
                  >
                    <div className="flex flex-col items-center justify-center">
                      <Icon
                        size={15}
                        className={
                          activeTab === value
                            ? "text-teal-600"
                            : "text-gray-500"
                        }
                      />
                      <p className="text-xs">{label}</p>
                    </div>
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
