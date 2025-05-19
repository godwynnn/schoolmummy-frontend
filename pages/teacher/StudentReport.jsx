import React, { useEffect, useRef, useState } from "react";
import { Download } from "@mui/icons-material";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import { useUserContext } from "../../contexts/UserContext";
import Button from "../../components/Button";
import { useParams } from "react-router-dom";
import Input from "../../components/Input";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import toastMessage from "../../utils/toast";
import { PUT } from "../../utils/request";
import ResultScore from "../../components/student/ResultScore";
import ResultAttendance from "../../components/student/ResultAttendance";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import Report from "../../components/Report";

function StudentReport() {
  document.title = "Report";
  const { teacherProfiles } = useTeacherProfilesContext();
  const [schoolProfile, setSchoolProfile] = useState("");
  const params = useParams();
  const campusId = params.cid;
  const [report, setReport] = useState("");
  const reportId = params.id;
  const [student, setStudent] = useState(false);
  const [campusProfile, setcampusProfile] = useState(false);

  console.log(campusProfile)
  useEffect(() => {
    if (campusProfile) {
      setStudent(
        (_) =>
          campusProfile.students.filter(
            (student) => student.id == report.student
          )[0]
      );
    }
  }, [campusProfile]);

  const [attachPinForm, setAttachPinForm] = useState({
    pin: "",
    report_id: reportId,
  });
  // useEffect(() => {
  //   if (teacherProfiles) {
  //     setReports((_) =>
  //       teacherProfiles.reports.filter((report) => report.id == reportId)
  //     );
  //   }
  // }, [teacherProfiles]);

  useEffect(() => {
    if (teacherProfiles) {
      setcampusProfile(
        (_) =>
          teacherProfiles.campus_profiles.filter(
            (campusProfile) => campusProfile.campus.id == campusId
          )[0]
      );
      setSchoolProfile(
        (_) =>
          teacherProfiles.school_profiles.filter(
            (schoolProfile) => schoolProfile.school.id == campusProfile.school
          )[0]
      );
    }
  }, [teacherProfiles]);

  console.log(schoolProfile)

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { setIsLoading } = useLoadingContext();

  // useEffect(() => {
  //   let emptyFields = 0;
  //   Object.entries(attachPinForm).forEach((entry) => {
  //     const [key, value] = entry;
  //     if (!value) {
  //       emptyFields++;
  //     }
  //   });

  //   if (emptyFields) setSubmitBtnStatus(() => true);
  //   else setSubmitBtnStatus(() => false);
  // }, [attachPinForm]);

  // const attachReportToPin = () => {
  //   setIsLoading(() => true);
  //   PUT({
  //     url: "/student/attach-report-to-pin",
  //     body: attachPinForm,
  //   })
  //     .then((response) => {
  //       setIsLoading(() => false);
  //       if (response["status"] == "success") {
  //         setReports((_) => response.reports);
  //         // toastMessage('success','PIN attached')
  //       } else if (response["status"] == "error") {
  //         toastMessage("error", response["error"]);
  //       }
  //     })
  //     .catch((error) => {
  //       toastMessage("error", error);
  //       setIsLoading(() => false);
  //     });
  // };

  useEffect(() => {
    if (teacherProfiles) {
      setReport(() => teacherProfiles.reports.filter((report, _) => report.id == reportId)[0]);
    }
  }, [teacherProfiles]);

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
    reportPdf.save("report.pdf");
  };
  return (
    <div className=" relative w-full">
      <div className="container pb-3">
        <span className="text-lg rounded-full p-1 bg-gray-200 px-3 font-semibold">
          /Student Report
        </span>

        <p className="md:text-2xl mt-10">
          <span className="font-semibold">
            {student?.first_name} {student?.last_name}
          </span>{" "}
               {report &&   `- ${report?.class.section.name} ${report?.class.index}`}
        </p>
      </div>
      <div className="">
        {report ? (
          <>
            <div className="">
              <Button
                onClick={() => downloadPDF()}
                text={"Download"}
                icon={<Download />}
              ></Button>
            </div>
            <div className="p-10 relative w-[900] h-[1260px] mt-10" ref={reportRef}>
              <img
                src="/images/result-background.jpg"
                alt=""
                className=" rounded-2xl absolute z-0 top-0 right-0 left-0 bottom-0 opacity-15  w-full "
              />
              {report && student && schoolProfile ? (
                <Report report={report} student={student} school={schoolProfile.school} />
              ) : (
                <p>No report found</p>
              )}
            </div>
          </>
        ) : (
          <CircularLoading />
        )}
      </div>
    </div>
  );
}

export default StudentReport;
