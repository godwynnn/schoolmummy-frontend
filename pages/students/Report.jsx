import { Download } from "@mui/icons-material";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import NotFound from "../../components/NotFound";
import ReportTemplate from "../../components/ReportTemplate";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useReportsContext } from "../../contexts/student/ReportContext";
import { useUserContext } from "../../contexts/UserContext";

function Report() {
  const { user, setUser } = useUserContext();
  const { reports, setReports } = useReportsContext();
  const [report, setReport] = useState(null);
  const params = useParams();
  const reportId = params.id;
  const [attachPinForm, setAttachPinForm] = useState({
    pin: "",
    report_id: reportId,
  });

  const { setIsLoading } = useLoadingContext();

  document.title = `${report?.school_class?.name || report?.classroom.name || ""} Report - SchoolMummy`;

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
          <>
                      <div className="flex justify-end">

              <Button
                onClick={() => downloadPDF()}
                text={"Download"}
                icon={<Download />}
              ></Button>
            </div>
            <div
              className="relative w-[900px] h-[1260px] mt-10"
              ref={reportRef}
            >
              {report != null ? report ? (
                <ReportTemplate
                  report={report}
                />
              ) : (
                <NotFound />
              ):
              <CircularLoading />}
            </div>
          </>
     
      </div>
    </div>
  );
}

export default Report;
