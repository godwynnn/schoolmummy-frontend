import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useOutletContext, useParams, useSearchParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import CircularLoading from "../../../components/CircularLoading";
import NotFound from "../../../components/NotFound";
import { submitRequest } from "../../../utils/submitRequest";
import AIReview from "../../sms/components/AIReview";
import StudentProfile from "./components/StudentProfile";
import StudentReports from "./components/StudentReports";

function Student() {
  const [reports, setReports] = useState(null);
  const { classProfile } = useOutletContext();
  const params = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const studentId = params.stid;
  const [studentProfile, setStudentProfile] = useState(null);

  // Get tab from URL or default to profile
  const tabFromUrl = searchParams.get("tab") || "profile";
  const [activeTab, setActiveTab] = useState(tabFromUrl || "profile");
  const { width: UIWidth, ref: UIRef } = useResizeObserver();

  const getStudent = async () => {
    submitRequest({
      url: "/teacher/school/class/student",
      params: {
        school_id: classProfile.school.id,
        school_class_id: classProfile.school_class.id,
        student_id: studentId,
      },
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setStudentProfile(() => res.profile);
        } else setStudentProfile(false);
      },
      onError: (res) => {
        setStudentProfile(false);
      },
    });
  };

  const getStudentReports = async () => {
    submitRequest({
      url: "/teacher/school/class/student/reports",
      params: {
        school_id: studentProfile.school.id,
        school_class_id: studentProfile.class_profile?.school_class?.id,
        student_id: studentProfile.user.id,
      },
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setReports(() => res.reports);
        }
      },
    });
  };

  useEffect(() => {
    if (classProfile) getStudent();
  }, [classProfile]);

  useEffect(() => {
    if (studentProfile) getStudentReports();
  }, [studentProfile]);

  // Keep tab in sync with URL
  useEffect(() => {
    if (activeTab !== tabFromUrl) {
      setSearchParams({ tab: activeTab });
    }
  }, [activeTab, tabFromUrl, setSearchParams]);

  const [tabData, setTabData] = useState([]);
  useEffect(() => {
    studentProfile &&
      reports &&
      setTabData([
        {
          label: "AI Review",
          value: "ai",
          content: (
            <AIReview studentProfile={studentProfile} reports={reports} />
          ),
        },
        {
          label: "Profile",
          value: "profile",
          content: <StudentProfile studentProfile={studentProfile} />,
        },
        {
          label: "Reports",
          value: "reports",
          content: (
            <StudentReports studentProfile={studentProfile} reports={reports} />
          ),
        },
      ]);
  }, [studentProfile, reports]);

  if (studentProfile == null) return <CircularLoading />;
  if (studentProfile == false) return <NotFound />;

  return (
    <div ref={UIRef} className="">
      <Tabs value={activeTab} onChange={(val) => setActiveTab(val)}>
        <TabsHeader
          className="rounded-none p-0 flex-wrap flex flex-row gap-5 fixed bg-white z-10"
          style={{ width: UIWidth }}
          indicatorProps={{
            className:
              "bg-transparent border-b-2 border-sky-700 shadow-none rounded-none transition-all duration-300",
          }}
        >
          {tabData.map(({ label, value }) => (
            <Tab
              key={value}
              value={value}
              onClick={() => setActiveTab(value)}
              className={`${
                activeTab === value ? "text-sky-700" : ""
              } w-max text-sm p-2`}
            >
              {label}
            </Tab>
          ))}
        </TabsHeader>

        <TabsBody className="pt-15">
          {tabData.map(({ value, content }) => (
            <TabPanel key={value} value={value}>
              {content}
            </TabPanel>
          ))}
        </TabsBody>
      </Tabs>
    </div>
  );
}

export default Student;
