import { Tab, TabPanel, Tabs, TabsBody, TabsHeader } from "@material-tailwind/react";
import { Download } from "@mui/icons-material";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import { useEffect, useRef, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import ReportTemplate from "../../components/ReportTemplate";
import { GET } from "../../utils/request";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import ResultMetrics from "./components/ResultMetrics";

function StudentReport() {
  const params = useParams();
  const studentId = params.stid;
  const reportId = params.rid;
  const schoolId = params.scid;

  const [student, setStudent] = useState(null);
  const [report, setReport] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const reportRef = useRef(null);

  // Initialize activeTab from URL
  const tabFromUrl = searchParams.get("tab") || "preview";
  const [activeTab, setActiveTab] = useState(tabFromUrl);

  document.title = `${student?.user?.first_name || ""} ${
    student?.user?.last_name || ""
  } Report - SchoolMummy`;

  // Fetch student profile
  useEffect(() => {
    if (studentId) {
      GET({
        url: "/academy/student-profile",
        params: { student_profile_id: studentId, school_id: schoolId },
      }).then((response) => {
        if (response.student_profile) setStudent(response.student_profile);
        else if (response.error) toastMessage("error", response.error);
      });
    }
  }, [studentId, schoolId]);

  // Fetch report

  useEffect(() => {
    if (student) {
        submitRequest({
          url: "/academy/student/reports",
          method: "GET",
          params: { student_id: studentId, school_id: schoolId },
          onSuccess: (response) => {
           setReport(response.reports.find((r) => r.id == reportId) || null);
          },
          onError: () => {
            setReport('');
          },
        });
    }
  }, [student, reportId]);

  // Sync tab changes to URL
  useEffect(() => {
    setSearchParams({ tab: activeTab }, { replace: false });
  }, [activeTab, setSearchParams]);

  // Sync URL changes (back/forward navigation) to activeTab
  useEffect(() => {
    const currentTab = searchParams.get("tab") || "preview";
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [searchParams]);

  const downloadPDF = async () => {
    const element = reportRef.current;
    if (!element) return alert("No element found");

    const reportCanvas = await html2canvas(element);
    const reportData = reportCanvas.toDataURL("image/png");
    const reportPdf = new jsPDF({ orientation: "portrait", unit: "px", format: "A4" });
    reportPdf.addImage(reportData, "png", 0, 0, 450, 630);
    reportPdf.save(
      `${student.user.first_name}-${student.user.last_name}-${report.school_class.name}-${report.academic_cycle.name}-report.pdf`
    );
  };

  const tabsData = [
    {
      label: "Preview",
      value: "preview",
      content: report ? (
        <>
          <div className="p-2">
            <div className="flex justify-end">

          <Button onClick={downloadPDF} text="Download" icon={<Download />} />
            </div>
            <div className="relative w-[900px] h-[1260px] mt-10" ref={reportRef}>
              {report.scores.length && student ? <ReportTemplate report={report} student={student} /> : <p>No report found</p>}
            </div>
          </div>
        </>
      ) : (
        <CircularLoading />
      ),
    },
    {
      label: "Metrics",
      value: "metrics",
      content: report ? <ResultMetrics report={report} /> : <CircularLoading />,
    },
  ];

  return (
    <div>
      {student && report ? (
        <>
          <div className="p-2">
            <span className="text-2xl font-semibold">Student Report</span>
            <p className="md:text-sm">
              <span className="font-semibold">{student?.user?.first_name} {student?.user?.last_name}</span>{" "}
              {report && `- ${report?.school_class.name} - ${report.academic_cycle.name} ${report.academic_cycle.session.name}`}
            </p>
          </div>

          <div className="">
            <Tabs key={activeTab} value={activeTab} className="w-full">
              <TabsHeader
                className="rounded-none bg-transparent p-0 flex-wrap flex flex-row gap-5"
                indicatorProps={{ className: "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none" }}
              >
                {tabsData.map(({ label, value }) => (
                  <Tab
                    key={value}
                    value={value}
                    onClick={() => setActiveTab(value)}
                    className={`${activeTab === value ? "text-teal-700" : ""} w-max text-sm p-2`}
                  >
                    {label}
                  </Tab>
                ))}
              </TabsHeader>

              <TabsBody className="mt-5">
                {tabsData.map(({ value, content }) => (
                  <TabPanel key={value} value={value} className="p-2">
                    {content}
                  </TabPanel>
                ))}
              </TabsBody>
            </Tabs>
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default StudentReport;
