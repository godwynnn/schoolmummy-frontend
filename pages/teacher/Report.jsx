import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import { ChartColumn, Download, FileSpreadsheet } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomVerticalTab from "../../components/CustomVerticalTab";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useUserContext } from "../../contexts/UserContext";
import { submitRequest } from "../../utils/submitRequest";
import ReportTemplate from "../sms/components/ReportTemplate";
import ResultMetrics from "../sms/components/ResultMetrics";

function Report() {
  const { classProfile } = useOutletContext();
  const { user } = useUserContext();
  const [report, setReport] = useState(null);
  const params = useParams();
  const reportId = params.id;
  const studentId = params.stid;
  const [studentProfile, setStudentProfile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false)
  const [isExporting, setIsExporting] = useState(false);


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

    const downloadPDF = async () => {
      const element = reportRef.current;
      if (!element) return;
  
      try {
        setIsExporting(true);
  
        // Apply PDF-only layout constraint
        element.classList.add("pdf-mode");
  
        const canvas = await html2canvas(element, {
          scale: 3,
          useCORS: true,
          backgroundColor: "#ffffff",
        });
  
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "px", "a4");
  
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
  
        const imgWidth = pdfWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
  
        let heightLeft = imgHeight;
        let position = 0;
  
        // First page
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
  
        // Remaining pages
        while (heightLeft > 0) {
          position -= pdfHeight;
          pdf.addPage();
          pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
          heightLeft -= pdfHeight;
        }
  
        pdf.save(
          `${studentProfile.user.first_name}-${studentProfile.user.last_name}-${report.school_class.name}-${report.academic_cycle.name}-report.pdf`
        );
      } finally {
        element.classList.remove("pdf-mode");
        setIsExporting(false);
      }
    };
  
  useEffect(() => {
    if (classProfile) getStudent();
  }, [classProfile]);

  useEffect(() => {
    if (studentProfile) getStudentReports();
  }, [studentProfile]);

  const reportRef = useRef(null);



  const tools = useMemo(
    () => [
      {
        label: "Preview",
        value: "preview",
        icon: FileSpreadsheet,
        content: report ? (
          <div className="p-2 overflow-x-auto">
            <div className="flex justify-end mb-4">
              <Button
                onClick={downloadPDF}
                isLoading={isExporting}
                text={"Download"}
                Icon={Download}
                disabled={isExporting}
              />
            </div>
  
            <div
              ref={reportRef}
              className="bg-white w-full max-w-[900px] mx-auto"
            >
              {report.scores?.length ? (
                <ReportTemplate report={report} studentProfile={studentProfile} />
              ) : (
                <p>No report found</p>
              )}
            </div>
          </div>
        ) : (
          <CircularLoading />
        ),
      },
      {
        label: "Metrics",
        value: "metrics",
        icon: ChartColumn,
        content: report ? (
          <ResultMetrics report={report} setReport={setReport} />
        ) : (
          <CircularLoading />
        ),
      },
    ],[report])

  return (
    <CustomVerticalTab tools={tools}  defaultTab={'preview'} title={'Report'} />
    
  );
}

export default Report;
