import { Download } from "@mui/icons-material";
import { CheckCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import NotFound from "../../components/NotFound";
import ReportTemplate from "../../components/ReportTemplate";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { downloadElementAsPDF } from "../../utils/downloadElementAsPDF";
import { submitRequest } from "../../utils/submitRequest";

export default function VerifyReport() {
  const [report, setReport] = useState(null);
  const params = useParams();
  const reportId = params.rid;
  const { setIsLoading } = useLoadingContext();
  const [isProcessing, setIsProcessing] = useState(false)

  const reportRef = useRef(null);

  document.title = `${
    report ? report.user?.first_name + " " + report?.user?.last_name : ""
  } Report Verification - SchoolMummy`;

  // Fetch report data
  useEffect(() => {
    if (!reportId) return;
    submitRequest({
      url: "/academy/verify-report",
      method: "GET",
      setIsLoading,
      params: { report_id: reportId },
      onSuccess: (response) => setReport(response.data),
      onError: () => setReport(false),
    });
  }, [reportId]);

  // High-resolution PDF download
const downloadPDF = async () => {
  if (reportRef.current) {
    try {
      setIsProcessing(true)
      await downloadElementAsPDF(reportRef.current, `report-${reportId}.pdf`);
      setIsProcessing(false)
    } catch (err) {
      setIsProcessing(false)
      console.error(err);
      alert("Failed to generate PDF");
    }
  }
};

  if (!reportId) return <NotFound />;

  return report != null ? (
    report ? (
      <div className="p-2 flex flex-col items-center">
        <div>
          <span className="text-2xl font-semibold">Report Verification</span>
        </div>

        <div className="mt-5 flex">
          <p className="text-green-700 flex gap-2 items-center">
            Result Verified <CheckCircle />
          </p>
        </div>

        <div className="flex justify-end mt-5 w-full max-w-[900px]">
          <Button
            onClick={downloadPDF}
            disabled={isProcessing}
            isLoading={isProcessing}
            text={"Download"}
            icon={<Download />}
          />
        </div>

        <div
          className="relative w-[900px] mt-10"
          ref={reportRef}
        >
          <ReportTemplate report={report} verify />
        </div>
      </div>
    ) : (
      <NotFound />
    )
  ) : (
    <CircularLoading />
  );
}
