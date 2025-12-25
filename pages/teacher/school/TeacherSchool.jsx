import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { File, MessageCircle, Users2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useOutletContext } from "react-router-dom";
import useResizeObserver from "use-resize-observer";

import CircularLoading from "../../../components/CircularLoading";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";
import ChatContainer from "../../school/components/ChatContainer";
import Participants from "../components/Participants";
import TeacherClassDropdown from "../components/TeacherClassDropdown";
import TeacherAssignmentsList from "../school/assignment/TeacherAssignmentsList";

export default function TeacherSchool() {
  const { ref: chatUI } = useResizeObserver();
  const { ref: containerRef, width: containerWidth } = useResizeObserver();
  const { schoolProfile, classProfile } = useOutletContext();

  const { user } = useUserContext();
  const navigate = useNavigate();
  const location = useLocation();

  // Tabs (URL controlled)
  const query = new URLSearchParams(location.search);
  const initialTab = query.get("tab") || "chat";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [studentProfiles, setStudentProfiles] = useState(null);
  const [teacherProfiles, setTeacherProfiles] = useState([]);
  document.title = ` ${classProfile?.school_class?.name} ${classProfile?.campus?.name ? ` - ${classProfile?.campus?.name}` : '' } -
                  ${schoolProfile.school?.name} - SchoolMummy`
  const getStudents = async () => {
    submitRequest({
      url: "/teacher/school/class/students",
      params: {
        school_id: schoolProfile.school.id,
        campus_id:classProfile.campus?.id || '',
        school_class_id: classProfile.school_class.id,
      },
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          console.log(res.profiles)
          setStudentProfiles(() => res.profiles);
        }
      },
    });
  };
  const getTeachers = async () => {
    submitRequest({
      url: "/teacher/school/class/teachers",
      params: {
        school_id: schoolProfile.school.id,
        campus_id:classProfile.campus?.id || '',
        school_class_id: classProfile.school_class.id,
      },
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setTeacherProfiles(() => res.profiles);
        }
      },
    });
  };

  useEffect(() => {
    if (classProfile) {
      getStudents();
      getTeachers();
    }
  }, [classProfile]);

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
        // {
        //   label: "Live",
        //   value: "live",
        //   Icon: Video,
        //   content: <div>Live Session</div>,
        // },
        {
          label: "Assignments",
          value: "assignment",
          Icon: File,
          content: <TeacherAssignmentsList profile={schoolProfile} />,
        },
        {
          label: "Students",
          value: "students",
          Icon: Users2,
          content: (
            <Participants
              studentProfiles={studentProfiles}
              classProfile={classProfile}
              teacherProfiles={teacherProfiles}
              schoolProfile={schoolProfile}
            />
          ),
        },
      ]);
    }
  }, [classProfile,studentProfiles, containerWidth]);

  // ===============================
  //          RENDER LOGIC
  // ===============================
  if (classProfile === null) {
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
                  {classProfile?.school_class?.name} {classProfile?.campus?.name ? ` - ${classProfile?.campus?.name}` : '' } - {schoolProfile.school?.name} 
                </div>
              </div>

              <TeacherClassDropdown
                schoolProfile={schoolProfile}
                classProfile={classProfile}
              />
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

              <div className="" ref={chatUI}>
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
