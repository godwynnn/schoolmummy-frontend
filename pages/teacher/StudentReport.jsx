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
    if (teacherProfiles) {
      setStudent(() =>
        teacherProfiles.campus_profiles
          .filter((profile) => profile.school.id == schoolId)[0]
          .students.filter((student) => (student.id = studentId))[0]
      );
    }
  }, [teacherProfiles]);



  useEffect(() => {
    if (reportId) {
      GET({
        url: "/teacher/student/reports",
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

  const [editReportForm, setEditReportForm] = useState({
    days_present: report?.days_present,
    days_absent: report?.days_absent,
    term_days: report?.term_days,
    student_id: report?.student,
    report_id: reportId,
    comment: report?.comment,
  });

  const [btnDisabled, setBtnDisabled] = useState(false);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    if (
      // !editReportForm.days_absent ||
      // !editReportForm.days_present ||
      !editReportForm.student_id ||
      !editReportForm.report_id
      // || !editReportForm.term_days
    )
      setBtnDisabled(() => true);
    else setBtnDisabled(() => false);
  }, [editReportForm]);

  useEffect(() => {
    if (report) {
      setEditReportForm((current) => ({
        ...current,
        days_present: report?.days_present,
        days_absent: report?.days_absent,
        term_days: report.term_days,
        student_id: report?.student.id,
        comment: report?.comment,
      }));
    }
  }, [report]);

  const submitEditReportForm = () => {
    setIsLoading(() => true);
    PUT({
      url: "/teacher/report",
      body: editReportForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Saved successfully");
        } else if (response.error == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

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
      content: (
        <div className="bg-gray-50 p-5 rounded-lg md:w-xl">
          <div className="">
            <p className="font-semibold">Attendance</p>
            <div className="mt-2">
              <Input
                label={"Days Present"}
                value={editReportForm.days_present}
                onChange={(value) => {
                  setEditReportForm((current) => ({
                    ...current,
                    days_present: value,
                  }));
                }}
              ></Input>
            </div>
            <div className="mt-2">
              <Input
                label={"Days Absent"}
                value={editReportForm.days_absent}
                onChange={(value) => {
                  setEditReportForm((current) => ({
                    ...current,
                    days_absent: value,
                  }));
                }}
              ></Input>
            </div>
            <div className="mt-2">
              <Input
                label={"Total"}
                value={editReportForm.term_days}
                onChange={(value) => {
                  setEditReportForm((current) => ({
                    ...current,
                    term_days: value,
                  }));
                }}
              ></Input>
            </div>
          </div>
          <div>
            <div className="mt-5">
              <p className="font-semibold">Others</p>
              <div className="mt-2">
                <Input
                  max_char={150}
                  type={"textarea"}
                  label={"Comment"}
                  value={editReportForm.comment}
                  onChange={(value) => {
                    setEditReportForm((current) => ({
                      ...current,
                      comment: value,
                    }));
                  }}
                ></Input>
              </div>
            </div>
          </div>
          <div className="mt-10">
            <Button
              text={"Save"}
              disabled={btnDisabled}
              onClick={submitEditReportForm}
            />
          </div>
        </div>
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
