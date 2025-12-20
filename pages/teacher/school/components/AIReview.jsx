import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import CircularLoading from "../../../../components/CircularLoading";
import { submitRequest } from "../../../../utils/submitRequest";
import SubjectPerformanceBarChart from "../../components/SubjectPerformanceBarChart";

export default function AIReview({ studentProfile }) {
  const [summary, setSummary] = useState(null);
  const [reports, setReports] = useState([]);
  const [data, setData] = useState();
  const [isProcessing, setIsProcessing] = useState(false);
  const [pdfMode, setPdfMode] = useState(false);
  const reviewRef = useRef(null);
  const getStudentReports = async () => {
    submitRequest({
      url: "/teacher/school/class/student/reports",
      params: {
        school_id: studentProfile.school.id,
        school_class_id: studentProfile.class_profile.school_class.id,
        student_id: studentProfile.user.id,
      },
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setReports(() => res.reports);
        }
      },
    });
  };

  useEffect(()=>{
    getStudentReports()
  },[])

  useEffect(() => {
    if (!reports.length) return;

    submitRequest({
      url: "/ai/summarize",
      method: "POST",
      data: {
        data: {
          student: `${studentProfile.user.first_name} ${studentProfile.user.last_name}`,
          scores: reports.flatMap((report) =>
            report.scores.map((score) => ({
              subject: score.subject,
              scores: score.scores,
            }))
          ),
        },
        sender:
          "parent of a child or to a teacher reporting the performance of his or her child or student",
      },
      onSuccess: (response) => {
        if (response.data) setSummary(response.data);
      },
      onError: (res) => {
        setSummary("");
        toast.error(res.error || "Failed to generate summary");
      },
    });
  }, [reports]);

  const downloadPDF = async () => {
    if (!reviewRef.current) return toast.error("Nothing to download");

    try {
      setIsProcessing(true);
      setPdfMode(true); // enable PDF mode for charts

      // Allow DOM to update for PDF mode
      await new Promise((r) => setTimeout(r, 100));

      // Capture the review container
      const canvas = await html2canvas(reviewRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#fff",
      });

      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: [canvas.width, canvas.height],
      });

      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
      pdf.save(`AI_Review.pdf`);

      setIsProcessing(false);
      setPdfMode(false); // reset PDF mode after download
    } catch (error) {
      setIsProcessing(false);
      setPdfMode(false);
      console.error("PDF generation error:", error);
      toast.error("Failed to generate PDF");
    }
  };

  return (
    <div className="layout-content-container flex flex-col w-full flex-1 relative">
      {summary !== null ? (
        summary ? (
          <>
            <div className="relative p-4 max-w-2xl dark:bg-background-dark/80 border border-black/5 dark:border-white/10">
              <div className="flex justify-end">
                <Button
                  onClick={downloadPDF}
                  isLoading={isProcessing}
                  disabled={isProcessing}
                  Icon={Download}
                  text={"Download"}
                />
              </div>

              <div className="p-4 max-w-2xl" ref={reviewRef}>
                <div className="rounded-xl bg-white overflow-hidden">
                  <div className="p-6 border-b border-black/5 dark:border-white/10">
                    <p className="text-xl font-bold text-[#181112] dark:text-white">
                      AI-Generated Performance Summary
                    </p>
                  </div>

                  <div className="p-6">
                    {summary.comment && (
                      <p className="text-base leading-relaxed text-[#181112] dark:text-gray-300">
                        {summary.comment}
                      </p>
                    )}
                  </div>

                  {summary.metrics?.breakdown?.length > 0 && (
                    <div className="p-6">
                      <SubjectPerformanceBarChart
                        data={
                          summary.metrics?.breakdown || [
                            { subject: "English", value: 70 },
                            { subject: "Maths", value: 50 },
                            { subject: "Chemistry", value: 70 },
                            { subject: "Biology", value: 50 },
                            { subject: "English", value: 70 },
                            { subject: "Maths", value: 50 },
                            { subject: "Chemistry", value: 70 },
                            { subject: "Biology", value: 50 },
                          ]
                        }
                        pdfMode={pdfMode}
                      />
                    </div>
                  )}

                  {summary.metrics?.derived?.length > 0 && (
                    <div className="p-6 mt-5">
                      <h2 className="text-[22px] font-bold text-[#181112] dark:text-white">
                        Key Insights
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                        {summary.metrics.derived.map((item) => (
                          <div
                            key={item.title}
                            className="p-4 rounded-lg bg-background-light dark:bg-white/5 border border-black/5 dark:border-white/10"
                          >
                            <p className="text-sm font-medium text-[#886368] dark:text-gray-400">
                              {item.title}
                            </p>
                            <p className="text-primary text-lg font-bold mt-1">
                              {item.insight.value}
                            </p>
                            <p className="text-sm text-[#181112] dark:text-gray-300">
                              {item.insight.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        ) : (
          <p className="text-sm">No AI review for now</p>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}
