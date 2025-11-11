import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { submitRequest } from "../../utils/submitRequest";
import StudentProfile from "./components/StudentProfile";
import StudentReports from "./components/StudentReports";

function Student() {
  const { schoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const [studentProfile, setStudentProfile] = useState(null);
  const [reports, setReports] = useState(null);
  const [campus, setCampus] = useState(false);

  const params = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const studentId = params.stid;
  const schoolId = params.scid;

  // Get tab from URL or default to profile
  const tabFromUrl = searchParams.get("tab") || "profile";
  const [activeTab, setActiveTab] = useState(tabFromUrl || "profile");

  useEffect(() => {
    if (school && studentProfile) {
      setCampus((_) =>
        school.campuses.find((campus) => campus.id == studentProfile.campus)
      );
    }
  }, [school, studentProfile]);

  useEffect(() => {
    if (school && studentId) {
      setStudentProfile(school.students.find((s) => s.user.id == studentId) || null);
    }
  }, [school, studentId]);

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        schoolProfiles.find((profile) => profile.id == schoolId) || null
      );
    }
  }, [schoolProfiles, schoolId]);

  useEffect(() => {
    if (studentProfile) {
      document.title = `${studentProfile?.user?.first_name} ${studentProfile?.user?.last_name} - SchoolMummy`;

      submitRequest({
        url: "/academy/student/reports",
        method: "GET",
        params: { student_id: studentId, school_id: schoolId },
        onSuccess: (response) => {
          if (response.reports) setReports(response.reports);
        },
        onError: () => {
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

  console.log(studentProfile)
  console.log(school)
  const [tabData, setTabData] = useState([]);
  useEffect(() => {
    setTabData([
      {
        label: "Profile",
        value: "profile",
        content:
          studentProfile ? (
            <StudentProfile
              studentProfile={studentProfile}
              school={school}
              campus={campus}
            />
          ) : (
            <CircularLoading />
          ),
      },
      {
        label: "Reports",
        value: "reports",
        content:
          reports != null ? (
            reports.length ? (
              <StudentReports
                reports={reports}
                studentProfile={studentProfile}
                schoolId={schoolId}
              />
            ) : (
              <p>No reports to show</p>
            )
          ) : (
            <CircularLoading />
          ),
      },
    ]);
  }, [studentProfile, campus, reports]);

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
