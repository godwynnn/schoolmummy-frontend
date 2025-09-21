import React, { useEffect, useRef, useState } from "react";
import { Download } from "@mui/icons-material";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import Button from "../../components/Button";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import Report from "../../components/ReportTemplate";
import Input from "../../components/Input";
import { GET, POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import ResultMetrics from "../../components/ResultMetrics";

function StudentReport() {
  const params = useParams();
  const [report, setReport] = useState(null);
  const { teacherProfiles } = useTeacherProfilesContext();
  const reportId = params.rid;
  const studentId = params.stid;
  const schoolId = params.scid;
  const [student, setStudent] = useState(null);
  document.title = `${student?.user?.first_name || ""} ${
    student?.user?.last_name || ""
  } Report - SchoolMummy`;


  useEffect(() => {
    if (studentId) {
      GET({
        url: "/academy/student-profile",
        params: { student_profile_id: studentId, school_id: schoolId },
      }).then((response) => {
        if (response.student_profile) {
          setStudent(() => response.student_profile);
        } else if (response.error) toastMessage("error", response.error);
      });
    }
  }, [studentId]);

  useEffect(() => {
    if (reportId) {
      GET({
        url: "/academy/student/reports",
        params: { student_id: studentId, school_id: schoolId },
      }).then((response) => {
        if (response.reports) {
          setReport(
            response.reports.filter((report) => (report.id = reportId))[0]
          );
        } else if (response.error) toastMessage("error", response.error);
      });
    }
  }, [reportId]);

  const [attachPinForm, setAttachPinForm] = useState({
    pin: "",
    report_id: reportId,
  });

  const reportRef = useRef(null);

  const downloadPDF = async () => {
    const element = reportRef.current;
    if (!element) {
      alert("No element found");
    }
    const reportCanvas = await html2canvas(element);
    const reportData = reportCanvas.toDataURL("image/png");
    const reportPdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: "A4",
    });
    reportPdf.addImage(reportData, "png", 0, 0, 450, 630);
    reportPdf.save(
      `${student.user.first_name}-${student.user.last_name}-${report.class.section.name}-${report.class.index}-${report.term.name}-report.pdf`
    );
  };

  const [activeTab, setActiveTab] = useState("report");
  const data = [
    {
      label: "Report",
      value: "report",
      content: report ? (
        <>
          <div className="">
            <Button
              onClick={() => downloadPDF()}
              text={"Download"}
              icon={<Download />}
            ></Button>
          </div>
          <div className="p-5">
            <div
              className="relative w-[900px] h-[1260px] mt-10"
              ref={reportRef}
            >
              {report ? (
                report.scores.length && student ? (
                  <Report report={report} student={student} />
                ) : (
                  <p>No report found</p>
                )
              ) : (
                <CircularLoading />
              )}
            </div>
          </div>
        </>
      ) : (
        <CircularLoading />
      ),
    },
    ,
    {
      label: "Metrics",
      value: "metric",
      content:
        report && student ? (
          <ResultMetrics report={report} />
        ) : (
          <CircularLoading />
        ),
    },
  ];

  return (
    <div className="">
      {student != null ? (
        student ? (
          <>
            <div className="md:p-3 p-2">
              <span className="text-2xl font-semibold">Student Report</span>

              <p className="md:text-sm">
                <span className="font-semibold">
                  {student?.user?.first_name} {student?.user?.last_name}
                </span>{" "}
                {report &&
                  `- ${report?.class.section.name} ${report?.class.index}`}
              </p>
            </div>
            <div className="">
              <Tabs value={activeTab}>
                <TabsHeader
                  className="rounded-none border-b border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-5"
                  indicatorProps={{
                    className:
                      "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none",
                  }}
                >
                  {data.map(({ label, value }) => (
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
                  {data.map(({ value, content }) => (
                    <TabPanel key={value} value={value} className="">
                      {content}
                    </TabPanel>
                  ))}
                </TabsBody>
              </Tabs>
            </div>
          </>
        ) : (
          <p className="text-center">Student not found</p>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default StudentReport;
