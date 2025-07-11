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
import ReportTemplate from "../../components/ReportTemplate";
import { useReportsContext } from "../../contexts/student/ReportContext";

function Report() {
  const { user, setUser } = useUserContext();
  const { reports, setReports } = useReportsContext();
  const [report, setReport] = useState("");
  const params = useParams();
  const reportId = params.id;
  const [attachPinForm, setAttachPinForm] = useState({
    pin: "",
    report_id: reportId,
  });

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { setIsLoading } = useLoadingContext();

  document.title = `${report?.class?.section?.name} ${report?.class?.index} Report - SchoolMummy`;
  useEffect(() => {
    let emptyFields = 0;
    Object.entries(attachPinForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [attachPinForm]);

  const attachReportToPin = () => {
    setIsLoading(() => true);
    PUT({
      url: "/student/attach-report-to-pin",
      body: attachPinForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setReports((_) => response.reports);
          // toastMessage('success','PIN attached')
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  useEffect(() => {
    if (reports) {
      setReport(() => reports.filter((report, _) => report.id == reportId)[0]);
    }
  }, [reports]);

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
    <div className="md:p-3 p-2">
      <div className="">
        <span className="text-2xl font-semibold">Report</span>
      </div>
      <div className="mt-5">
        {!report?.campus?.school.require_report_pin || report?.pin ? (
          <>
            <div className=" ">
              <Button
                onClick={() => downloadPDF()}
                text={"Download"}
                className={
                  "bg-blue-500 hover:bg-blue-600 text-white font-semibold cursor-pointer"
                }
                icon={<Download />}
              ></Button>
            </div>
            <div
              className="relative w-[900px] h-[1260px] mt-10"
              ref={reportRef}
            >
              {report && user && report?.school ? (
                <ReportTemplate
                  campus={report.campus}
                  report={report}
                  student={{ user: user }}
                  school={report.school}
                />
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
                <Button
                  onClick={attachReportToPin}
                  disabled={submitBtnDisabled}
                  text={"Submit"}
                  className={"mt-5"}
                />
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
