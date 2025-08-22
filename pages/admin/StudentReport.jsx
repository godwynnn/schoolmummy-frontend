import React, { useEffect, useRef, useState } from "react";
import { Download } from "@mui/icons-material";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import Button from "../../components/Button";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import Report from "../../components/ReportTemplate";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import Input from "../../components/Input";
import { GET, POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { UseStudentsContext } from "../../contexts/admin/StudentsContext";
import ResultMetrics from "../../components/ResultMetrics";

function StudentReport() {
  const params = useParams();
  const { studentsProfiles } = UseStudentsContext();
  const studentId = params.stid;
  const [report, setReport] = useState(null);
  const reportId = params.rid;
  const schoolId = params.scid;
  const [student, setStudent] = useState(null);
  document.title = `${student?.user?.first_name || ""} ${
    student?.user?.last_name || ""
  } Report - SchoolMummy`;

  useEffect(() => {
    if (student) {
      GET({
        url: "/admin/student/reports",
        params: { student_id: student.id },
      }).then((response) => {
        if (response.reports)
          setReport(
            response.reports.filter((report) => (report.id = reportId))[0]
          );
        else if (response.error) toastMessage("error", response.error);
      });
    }
  }, [student]);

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

  const [attachPinForm, setAttachPinForm] = useState({
    pin: "",
    report_id: reportId,
  });

  const reportRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);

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
  
  return (
    <div className="md:p-3 p-2">
      {student != null && report != null ? (
        student && report ? (
          <>
            <div className="">
              <span className="text-2xl font-semibold">Student Report</span>

              <p className="md:text-sm">
                <span className="font-semibold">
                  {student?.user?.first_name} {student?.user?.last_name}
                </span>{" "}
                {report &&
                  `- ${report?.class.section.name} ${report?.class.index}`}
              </p>
            </div>
            <div className="mt-10">
              <Tabs
                onSelect={(index) => setActiveTab(() => index)}
                className={`flex flex-col relative`}
              >
                <TabList
                  className={`flex flex-wrap md:gap-1 gap-1 w-full bg-white mt-5 sm:text-sm text-xs font-semibold mb-10`}
                >
                  <Tab>
                    <button
                      type="button"
                      className={`${
                        activeTab == 0 ? "bg-black text-white" : ""
                      } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center md:px-3 px-2 py-1 hover:bg-gray-100 hover:text-black group text-black`}
                    >
                      Preview
                    </button>
                  </Tab>
                  <Tab>
                    <button
                      type="button"
                      className={`${
                        activeTab == 1 ? "bg-black text-white" : ""
                      } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center md:px-3 px-2 py-1 hover:bg-gray-100 hover:text-black group text-black`}
                    >
                      Metrics
                    </button>
                  </Tab>
                </TabList>

                <TabPanel>
                  {report ? (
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
                            report.scores.length &&
                            student ? (
                              <Report
                                report={report}
                                student={student}
                              />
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
                  )}
                </TabPanel>
                <TabPanel>
                  {
                      report != null ?
                       <ResultMetrics report={report} />
                       :
                       <CircularLoading />
                  }
               
                </TabPanel>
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
