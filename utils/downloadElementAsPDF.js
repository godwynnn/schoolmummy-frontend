import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";

/**
 * Generates a high-resolution PDF from a DOM element
 * @param {HTMLElement} element - The element to capture
 * @param {string} filename - Name of the PDF file
 * @param {number} scale - Canvas scale factor for high-res (default 3)
 */
export async function downloadElementAsPDF(element, filename = "document.pdf", scale = 3) {
  if (!element) {
    throw new Error("No element provided to generate PDF.");
  }

  // Capture element with html2canvas at high resolution
  const canvas = await html2canvas(element, {
    scale,
    useCORS: true,
    logging: false,
    scrollY: -window.scrollY,
  });

  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("portrait", "pt", "a4");
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pdfWidth;
  const imgHeight = (canvas.height * pdfWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  // Add first page
  pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
  heightLeft -= pdfHeight;

  // Add additional pages if needed
  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;
  }

  pdf.save(filename);
}
