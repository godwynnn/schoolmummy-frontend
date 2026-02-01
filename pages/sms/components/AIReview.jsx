import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import { Download } from "lucide-react";
import { useRef, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import { submitRequest } from "../../../utils/submitRequest";
import SubjectPerformanceBarChart from "../../teacher/components/SubjectPerformanceBarChart";

export default function AIReview({ studentProfile, reports }) {
  const [summary, setSummary] = useState(studentProfile.ai_review);
  const [isProcessing, setIsProcessing] = useState(false);
  const [pdfMode, setPdfMode] = useState(false);
  const reviewRef = useRef(null);
  const scores = reports?.flatMap((report) =>
    report.scores.map((score) => ({
      subject: score.subject.name,
      score: score.total,
      period: `${score.academic_cycle.name} ${score.academic_cycle.session.name}`,
    })),
  );
  const [fetchingReview, setFetchingReview] = useState(false);
  const getAIReview = () => {
    if (!scores.length) return;

    submitRequest({
      url: "/ai/school-summarize-reports",
      method: "POST",
      setIsLoading: setFetchingReview,
      data: {
        student_id: studentProfile.user.id,
        school_id: studentProfile.school.id,
        data: {
          student: `${studentProfile.user.first_name} ${studentProfile.user.last_name}`,
          scores: scores,
        },
        sender:
          "parent of a child or to a teacher reporting the performance of his or her child or student",
      },
      onSuccess: (response) => {
        if (response.data) setSummary(response.data);
      },
      onError: (res) => {
        toast.error(res.error || "Failed to generate summary");
      },
    });
  };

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
      {summary ? (
        <>
          <div className="relative p-4 max-w-2xl :bg-background-dark/80 border border-black/5 :border-white/10">
            <div className="flex justify-end gap-2">
              {scores.length >= 3 && (
                <Button
                  disabled={fetchingReview}
                  onClick={getAIReview}
                  text={"Refresh review"}
                />
              )}
              {summary.comment && (
                <Button
                  onClick={downloadPDF}
                  isLoading={isProcessing}
                  disabled={isProcessing}
                  Icon={Download}
                  text={"Download"}
                />
              )}
            </div>

            <div className="p-4 max-w-2xl" ref={reviewRef}>
              <div className="rounded-xl bg-white overflow-hidden">
                <div className="p-6 border-b border-black/5 :border-white/10">
                  <p className="text-xl font-bold text-[#181112] :text-white">
                    AI-Generated Performance Summary
                  </p>
                </div>

                {summary.comment ? (
                  <div>
                    <div className="p-6">
                      {summary.comment && (
                        <p className="text-base leading-relaxed text-[#181112] :text-gray-300">
                          {summary.comment}
                        </p>
                      )}
                    </div>

                    {summary.metrics?.breakdown?.length > 0 && (
                      <div className="p-6">
                        <SubjectPerformanceBarChart
                          data={summary.metrics?.breakdown || []}
                          pdfMode={pdfMode}
                        />
                      </div>
                    )}

                    {summary.metrics?.derived?.length > 0 && (
                      <div className="p-6 mt-5">
                        <h2 className="text-[22px] font-bold text-[#181112] :text-white">
                          Key Insights
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                          {summary.metrics.derived.map((item) => (
                            <div
                              key={item.title}
                              className="p-4 rounded-lg bg-background-light :bg-white/5 border border-black/5 :border-white/10"
                            >
                              <p className="text-sm font-medium text-[#886368] :text-gray-400">
                                {item.title}
                              </p>
                              <p className="text-primary text-lg font-bold mt-1">
                                {item.insight.value}
                              </p>
                              <p className="text-sm text-[#181112] :text-gray-300">
                                {item.insight.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : scores.length >= 3 ? (
                  fetchingReview ? (
                    <CircularLoading />
                  ) : (
                    <div className="flex items-center justify-center p-2">
                      <Button onClick={getAIReview} text={"Get review"} />
                    </div>
                  )
                ) : (
                  <p className="text-center text-sm p-4">
                    This student does not have enough data for AI Review
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <p className="text-sm">No AI review for now</p>
      )}
    </div>
  );
}
