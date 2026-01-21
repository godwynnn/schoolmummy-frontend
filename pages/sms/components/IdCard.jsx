import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import { Download, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { ENDPOINT } from "../../../utils/env";
import CardBack from "./CardBack";
import CardFront from "./CardFront";

export default function IdCard({ campus, school, user, role, studentClass }) {
  const frontRef = useRef(null);
  const backRef = useRef(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [avatarBase64, setAvatarBase64] = useState(null);
  const [logoBase64, setLogoBase64] = useState(null);

  const primaryColor = school?.branding?.primary_color || "#05505C";
  const secondaryColor = school?.branding?.secondary_color || "#05505C";

  // Convert image URL to base64
  const loadImageAsBase64 = async (url) => {
    try {
      const res = await fetch(url, { mode: "cors" });
      const blob = await res.blob();
      return await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch {
      return null;
    }
  };

  useEffect(() => {
    if (user?.avatar)
      loadImageAsBase64(ENDPOINT + user.avatar).then(setAvatarBase64);
    if (school?.logo)
      loadImageAsBase64(ENDPOINT + school.logo).then(setLogoBase64);
  }, [user?.avatar, school?.logo]);

  const downloadPDF = async () => {
    try {
      setIsProcessing(true);
      const front = frontRef.current;
      const back = backRef.current;
      if (!front || !back) return toast.error("Missing card sides");

      const btn = front.querySelector(".download-btn");
      if (btn) btn.style.display = "none";

      await new Promise((r) => setTimeout(r, 300)); // allow re-render before capture

      // Capture front
      const frontCanvas = await html2canvas(front, {
        scale: 4,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#fff",
        logging: false,
      });

      // Capture back
      const backCanvas = await html2canvas(back, {
        scale: 4,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#fff",
        logging: false,
      });

      if (btn) btn.style.display = "";

      const frontImg = frontCanvas.toDataURL("image/png");
      const backImg = backCanvas.toDataURL("image/png");

      // Validate PNGs before adding
      if (
        !frontImg.startsWith("data:image/png") ||
        !backImg.startsWith("data:image/png")
      ) {
        console.error("Invalid PNG data:", { frontImg, backImg });
        return toast.error("Error generating image — try again.");
      }

      // Create PDF
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: [212, 336], // physical ID card size
      });

      pdf.addImage(frontImg, "PNG", 0, 0, 212, 336);
      pdf.addPage();
      pdf.addImage(backImg, "PNG", 0, 0, 212, 336);

      setIsProcessing(false);
      pdf.save(`${user.first_name}-${user.last_name}-ID.pdf`);
    } catch (error) {
      setIsProcessing(false);
      console.error("PDF generation error:", error);
      toast.error("Failed to generate ID card PDF");
    }
  };

  return (
    <div className="relative group w-[212px] h-[336px]">
      {/* Download button (hidden in PDF) */}
      <button
        onClick={downloadPDF}
        disabled={isProcessing}
        className="download-btn absolute top-2 right-2 z-20 p-2 bg-gray-800 text-white hover:bg-black cursor-pointer rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        {isProcessing ? (
          <Loader2 size={15} className="animate-spin animate" />
        ) : (
          <Download size={15} />
        )}
      </button>

      {/* FRONT */}
      <div ref={frontRef} className="relative">
        <CardFront
          user={user}
          school={school}
          campus={campus}
          role={role}
          studentClass={studentClass}
          logoBase64={logoBase64}
          avatarBase64={avatarBase64}
          secondaryColor={secondaryColor}
          primaryColor={primaryColor}
        />
      </div>

      {/* BACK (hidden on screen, used for export) */}
      <div
        ref={backRef}
        className="absolute -left-[9999px] top-0 w-[212px] h-[336px] overflow-hidden"
      >
        <CardBack
          school={school}
          campus={campus}
          logoBase64={logoBase64}
          primaryColor={primaryColor}
        />
      </div>
    </div>
  );
}
