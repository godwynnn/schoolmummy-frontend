import { Download } from "@mui/icons-material";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import NotFound from "../../components/NotFound";
import ReportTemplate from "../../components/ReportTemplate";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useReportsContext } from "../../contexts/student/ReportContext";
import { useUserContext } from "../../contexts/UserContext";
import { downloadElementAsPDF } from "../../utils/downloadElementAsPDF";

function Report() {
  const { user, setUser } = useUserContext();
  const { reports } = useReportsContext();
  const [report, setReport] = useState(null);
  const params = useParams();
  const reportId = params.id;
  const { setIsLoading } = useLoadingContext();
  const [isProcessing, setIsProcessing] = useState(false)

  document.title = `${
    report?.school_class?.name || report?.classroom?.name || ""
  } Report - SchoolMummy`;

  useEffect(() => {
    if (reports) {
      setReport(() => reports.find((report, _) => report.id == reportId) || "");
    }
  }, [reports]);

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
          <div className="relative w-[900px] h-[1260px] mt-10" ref={reportRef}>
            {report != null ? (
              report ? (
                <ReportTemplate report={report} />
              ) : (
                <NotFound />
              )
            ) : (
              <CircularLoading />
            )}
          </div>
        </>
      </div>
    </div>
  );
}

export default Report;
