import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useOutletContext, useParams, useSearchParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import NotFound from "../../components/NotFound";
import { submitRequest } from "../../utils/submitRequest";
import AIReview from "./components/AIReview";
import StudentProfile from "./components/StudentProfile";
import StudentReports from "./components/StudentReports";

function Student() {
  const {school, setSchool} = useOutletContext()
  const [studentProfile, setStudentProfile] = useState(null);
  const [reports, setReports] = useState(null);
  const [campus, setCampus] = useState(false);

  const params = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const studentId = params.stid;

  // Get tab from URL or default to profile
  const tabFromUrl = searchParams.get("tab") || "profile";
  const [activeTab, setActiveTab] = useState(tabFromUrl || "profile");

  const getStudent = async () => {
    submitRequest({
      url: "/academy/student-profile",
      params: {
        school_id: school.id,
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
  
  useEffect(() => {
    if (school && studentProfile) {
      setCampus((_) =>
        school.campuses?.find((campus) => campus.id == studentProfile.campus)
      );
    }
  }, [school, studentProfile]);

  useEffect(() => {
    if (school && studentId) {
      getStudent()
    }
  }, [school, studentId]);



      document.title = `${studentProfile? `${studentProfile.user?.first_name} ${studentProfile?.user?.last_name}`:'Student Profile'} - SchoolMummy`;

  useEffect(() => {
    if (studentProfile) {

      submitRequest({
        url: "/academy/student/reports",
        method: "GET",
        params: { student_id: studentProfile.user.id, school_id: studentProfile.school.id },
        onSuccess: (response) => {
          if (response.reports) setReports(response.reports);
        }, 
        onError: (res) => {
          toast.error(res.error || "Reports could not be fetched")
          setReports([]);
        }, 
      });
    }
  }, [studentProfile]);


  // Keep tab in sync with URL
  useEffect(() => {
    if (activeTab !== tabFromUrl) {
      setSearchParams({ tab: activeTab });
    }
  }, [activeTab, tabFromUrl, setSearchParams]);

  const [tabData, setTabData] = useState([]);
  useEffect(() => {
    (studentProfile && reports) &&
    setTabData([
      {
        label: "AI Review",
        value: "ai",
        content: <AIReview studentProfile={studentProfile} reports={reports}/>,
      },
      {
        label: "Profile",
        value: "profile",
        content: <StudentProfile studentProfile={studentProfile} />,
      },
      {
        label: "Reports",
        value: "reports",
        content: <StudentReports studentProfile={studentProfile} reports={reports} />,
      },
    ]);
  }, [studentProfile, reports]);

  if (studentProfile == null) return <CircularLoading />
  if (!studentProfile) return <NotFound />
  return (
    <Tabs value={activeTab} onChange={(val) => setActiveTab(val)}>
      <TabsHeader
        className="rounded-none bg-transparent p-0 flex-wrap flex flex-row gap-5"
        indicatorProps={{
          className:
            "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none transition-all duration-300",
        }}
      >
        {tabData.map(({ label, value }) => (
          <Tab
            key={value}
            value={value}
            onClick={() => setActiveTab(value)}
            className={`${
              activeTab === value ? "text-teal-700" : ""
            } w-max text-sm p-2`}
          >
            {label}
          </Tab>
        ))}
      </TabsHeader>

      <TabsBody>
        {tabData.map(({ value, content }) => (
          <TabPanel key={value} value={value}>
            {content}
          </TabPanel>
        ))}
      </TabsBody>
    </Tabs>
  );
}

export default Student;
