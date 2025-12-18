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
import AIReview from "./components/AIReview";
import StudentProfile from "./components/StudentProfile";
import StudentReports from "./components/StudentReports";

function Student() {
  const [studentProfile, setStudentProfile] = useState(null);
  const [reports, setReports] = useState(null);
  const { classProfile } = useOutletContext();
  const params = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const studentId = params.stid;

  // Get tab from URL or default to profile
  const tabFromUrl = searchParams.get("tab") || "profile";
  const [activeTab, setActiveTab] = useState(tabFromUrl || "profile");
  const { width: UIWidth, ref:UIRef } = useResizeObserver();
  useEffect(() => {
    if (classProfile && studentId) {
      setStudentProfile(
        classProfile.students.find((s) => s.user.id == studentId) || null
      );
      setReports(() =>
        classProfile.reports?.length
          ? classProfile.reports.filter((rp) => rp.user.id == studentId)
          : []
      );
    }
  }, [classProfile, studentId]);

  // useEffect(() => {
  //   if (studentProfile) {
  //     document.title = `${studentProfile?.user?.first_name} ${studentProfile?.user?.last_name} - SchoolMummy`;

  //     submitRequest({
  //       url: "/teacher/school/student/reports",
  //       method: "GET",
  //       params: { student_id: studentId, school_id: classProfile.school.id },
  //       onSuccess: (response) => {
  //         if (response.reports) setReports(response.reports);
  //       },
  //       onError: (res) => {
  //         toast.error(res.error)
  //         setReports([]);
  //       },
  //     });
  //   }
  // }, [studentProfile]);

  // Keep tab in sync with URL
  useEffect(() => {
    if (activeTab !== tabFromUrl) {
      setSearchParams({ tab: activeTab });
    }
  }, [activeTab, tabFromUrl, setSearchParams]);

  const [tabData, setTabData] = useState([]);
  useEffect(() => {
    if (!studentProfile || reports == null) return;
    setTabData([
      {
        label: "AI Review",
        value: "ai",
        content:
          reports != null ? (
            <AIReview
              data={{
                student: `${studentProfile.user.first_name} ${studentProfile.user.last_name}`,
                scores: reports.flatMap((report) =>
                  report.scores.map((score) => ({
                    subject: score.subject,
                    scores: score.scores,
                  }))
                ),
              }}
            />
          ) : (
            <CircularLoading />
          ),
      },
      {
        label: "Profile",
        value: "profile",
        content: studentProfile ? (
          <StudentProfile studentProfile={studentProfile} />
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
              />
            ) : (
              <p>No reports to show</p>
            )
          ) : (
            <CircularLoading />
          ),
      },
    ]);
  }, [studentProfile, reports]);
console.log(UIWidth)
  return (
    <div ref={UIRef} className="">
      <Tabs value={activeTab} onChange={(val) => setActiveTab(val)}>
        <TabsHeader
          className="rounded-none p-0 flex-wrap flex flex-row gap-5 fixed bg-white z-10"
          style={{ width: UIWidth }}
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
