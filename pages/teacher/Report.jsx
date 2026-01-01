import { Download } from "@mui/icons-material";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import { useEffect, useRef, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import Input from "../../components/Input";
import ReportTemplate from "../../components/ReportTemplate";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useUserContext } from "../../contexts/UserContext";
import { submitRequest } from "../../utils/submitRequest";
import { downloadElementAsPDF } from "../../utils/downloadElementAsPDF";

function Report() {
  const { classProfile } = useOutletContext();
  const { user } = useUserContext();
  const [report, setReport] = useState(null);
  const params = useParams();
  const reportId = params.id;
  const studentId = params.stid;
  const [studentProfile, setStudentProfile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false)


  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { setIsLoading } = useLoadingContext();

  document.title = `${
    report?.school_class?.name || report?.classroom?.name || ""
  } Report - SchoolMummy`;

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
          setReport(
            res.reports?.find((r) => String(r.id) === String(reportId)) ||
              false
          );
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

  const reportRef = useRef(null);

  const downloadPDF = async () => {
    if (reportRef.current) {
      try {
        setIsProcessing(true);
        await downloadElementAsPDF(
          reportRef.current,
          `report-${
            report.user?.first_name + "-" + report?.user?.last_name
          }.pdf`
        );
        setIsProcessing(false);
      } catch (err) {
        setIsProcessing(false);
        console.error(err);
        alert("Failed to generate PDF");
      }
    }
  };


  return (
    <div className="md:p-3 p-2">
      <div className="">
        <span className="text-2xl font-semibold">Report</span>
      </div>
      <div className="mt-5">
        {report != null ? (
          <>
            <div className="flex justify-end">
               <Button
              onClick={downloadPDF}
              disabled={isProcessing}
              isLoading={isProcessing}
              text={"Download"}
              icon={<Download />}
            />
            </div>
            <div
              className="relative w-[900px] h-[1260px] mt-10"
              ref={reportRef}
            >
              {report && user && report?.school ? (
                <ReportTemplate report={report} student={report.student} />
              ) : (
                <p>No report found</p>
              )}
            </div>
          </>
        ) : (
          <div className="w-lg text-center">
            {report ? (
              <>
                <Input
                  label={"Enter Report PIN"}
                  onChange={(value) => {
                    setAttachPinForm((current) => ({
                      ...current,
                      pin: value,
                    }));
                  }}
                  placeholder={`e.g ${report?.campus?.school.name
                    .split(" ")
                    .map((nameWord, _) => nameWord[0])
                    .join("")}1234567890`}
                />
                <div className="mt-5">
                  <Button
                    onClick={attachReportToPin}
                    disabled={submitBtnDisabled}
                    text={"Submit"}
                    className={"mt-5"}
                  />
                </div>
              </>
            ) : (
              <CircularLoading />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Report;
