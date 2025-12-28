import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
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
  const { stid: studentId, rid: reportId, sid: schoolId } = useParams();

  const [student, setStudent] = useState(null);
  const [report, setReport] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  const reportRef = useRef(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "preview";

  /* ----------------------------- Page title ----------------------------- */
  useEffect(() => {
    if (student) {
      document.title = `${student.user.first_name} ${student.user.last_name} Report - SchoolMummy`;
    }
  }, [student]);

  /* -------------------------- Fetch student profile -------------------------- */
  useEffect(() => {
    if (!studentId) return;

    GET({
      url: "/academy/student-profile",
      params: {
        student_id: studentId,
        school_id: schoolId,
      },
    }).then((response) => {
      if (response.profile) {
        setStudent(response.profile);
      } else if (response.error) {
        setStudent(false)
        toastMessage("error", response.error);
      }
    });
  }, [studentId, schoolId]);

  /* ----------------------------- Fetch report ----------------------------- */
  useEffect(() => {
    if (!student) return;

    submitRequest({
      url: "/academy/student/reports",
      method: "GET",
      params: {
        student_id: studentId,
        school_id: schoolId,
      },
      onSuccess: (response) => {
        const found = response.reports?.find(
          (r) => String(r.id) === String(reportId)
        );
        setReport(found || false);
      },
      onError: () => setReport(false),
    });
  }, [student]);

  console.log(student)

  /* --------------------------- Tab URL sync --------------------------- */
  const handleTabChange = (value) => {
    setSearchParams({ tab: value }, { replace: false });
  };

  /* ----------------------------- PDF Export ----------------------------- */
  const downloadPDF = async () => {
    const element = reportRef.current;
    if (!element) return;

    try {
      setIsExporting(true);

      // Apply PDF-only layout constraint
      element.classList.add("pdf-mode");

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "px", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      // First page
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      // Remaining pages
      while (heightLeft > 0) {
        position -= pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      pdf.save(
        `${student.user.first_name}-${student.user.last_name}-${report.school_class.name}-${report.academic_cycle.name}-report.pdf`
      );
    } finally {
      element.classList.remove("pdf-mode");
      setIsExporting(false);
    }
  };

  /* ----------------------------- Tabs config ----------------------------- */
  const tabsData = [
    {
      label: "Preview",
      value: "preview",
      content: report ? (
        <div className="p-2 overflow-x-auto">
          <div className="flex justify-end mb-4">
            <Button
              onClick={downloadPDF}
              text={isExporting ? "Preparing PDF..." : "Download"}
              icon={<Download />}
              disabled={isExporting}
            />
          </div>

          <div
            ref={reportRef}
            className="bg-white w-full max-w-[900px] mx-auto"
          >
            {report.scores?.length ? (
              <ReportTemplate report={report} student={student} />
            ) : (
              <p>No report found</p>
            )}
          </div>
        </div>
      ) : (
        <CircularLoading />
      ),
    },
    {
      label: "Metrics",
      value: "metrics",
      content: report ? (
        <ResultMetrics report={report} setReport={setReport} />
      ) : (
        <CircularLoading />
      ),
    },
  ];

  /* ----------------------------- Render ----------------------------- */
  if (!student || !report) {
    return <CircularLoading />;
  }

  return (
    <div>
      <div className="p-2">
        <span className="text-2xl font-semibold">Student Report</span>
        <p className="md:text-sm">
          <span className="font-semibold">
            {student.user.first_name} {student.user.last_name}
          </span>{" "}
          – {report.school_class.name} – {report.academic_cycle?.name}{" "}
          {report.academic_cycle?.session?.name}
        </p>
      </div>

      <Tabs value={activeTab} className="w-full">
        <TabsHeader
          className="rounded-none bg-transparent p-0 flex flex-row gap-5"
          indicatorProps={{
            className:
              "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none",
          }}
        >
          {tabsData.map(({ label, value }) => (
            <Tab
              key={value}
              value={value}
              onClick={() => handleTabChange(value)}
              className={`w-max text-sm p-2 ${
                activeTab === value ? "text-teal-700" : ""
              }`}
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
  );
}

export default StudentReport;
