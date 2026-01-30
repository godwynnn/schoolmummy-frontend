import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import { useRef, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import CardBack from "./CardBack";
import CardFront from "./CardFront";

const CARD_WIDTH = 212;
const CARD_HEIGHT = 336;

const COLS = 3;
const ROWS = 3;

const PAGE_WIDTH = CARD_WIDTH * COLS; // 636px
const PAGE_HEIGHT = CARD_HEIGHT * ROWS; // 1008px

export default function BulkIdCardExport({ students, school, campus, role }) {
  const frontPagesRef = useRef(null);
  const backPageRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const downloadBulkPDF = async () => {
    try {
      setLoading(true);

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: [636, 1008],
      });

      const frontPages = frontPagesRef.current.children;

      // ---- FRONT PAGES ----
      for (let i = 0; i < frontPages.length; i++) {
        const canvas = await html2canvas(frontPages[i], {
          scale: 3,
          useCORS: true,
          backgroundColor: "#ffffff",
        });

        if (i > 0) pdf.addPage();
        pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, 636, 1008);
      }

      // ---- BACK PAGE (LAST PAGE) ----
      const backCanvas = await html2canvas(backPageRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      pdf.addPage();
      pdf.addImage(backCanvas.toDataURL("image/png"), "PNG", 0, 0, 636, 1008);

      pdf.save(`student-id-cards.pdf`);
    } catch (e) {
      console.error(e);
      toast.error("Failed to generate bulk ID cards");
    } finally {
      setLoading(false);
    }
  };

  // Split students into pages of 9
  const pages = [];
  for (let i = 0; i < students.length; i += 9) {
    pages.push(students.slice(i, i + 9));
  }

  return (
    <>
      <div className="flex justify-end">
        <Button
          onClick={downloadBulkPDF}
          disabled={loading}
          isLoading={loading}
          text={"Download all"}
        />
      </div>

      {/* FRONT PAGES (hidden) */}
      <div ref={frontPagesRef} className="absolute -left-[9999px]">
        {pages.map((page, index) => (
          <div
            key={index}
            className="grid grid-cols-3 grid-rows-3"
            style={{ width: 636, height: 1008 }}
          >
            {page.map((item) => (
              <CardFront
                key={item.user.id}
                user={item.user}
                role={role}
                school={school}
                campus={campus}
                studentClass={item?.class_profile?.school_class?.name}
                primaryColor={school.branding?.primary_color}
                secondaryColor={school.branding?.secondary_color}
              />
            ))}
          </div>
        ))}
      </div>

      {/* BACK PAGE (hidden, single page) */}
      <div
        ref={backPageRef}
        className="absolute -left-[9999px] grid grid-cols-3 grid-rows-3"
        style={{ width: 636, height: 1008 }}
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <CardBack
            key={i}
            school={school}
            campus={campus}
            primaryColor={school.branding?.primary_color}
          />
        ))}
      </div>
    </>
  );
}
