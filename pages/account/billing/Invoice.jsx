import { Badge } from "@mui/material";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Download, Printer } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../../components/Button";
import { UseInvoicesContext } from "../../../contexts/InvoicesContext";

export default function Invoice() {
  const { invid } = useParams();
  const navigate = useNavigate();
  const { invoices } = UseInvoicesContext();

  const reportRef = useRef(null);
  const [isExporting, setIsExporting] = useState(false);

  /** -----------------------------------------
   * Fetch specific invoice
   ------------------------------------------ */
  const invoice = useMemo(() => {
    if (!invoices) return null;
    return invoices.find(
      (inv) =>
        String(inv.reference) === String(invid) || inv.invoice_number === invid,
    );
  }, [invoices, invid]);

  if (!invoice) {
    return (
      <div className="max-w-4xl mx-auto p-10 text-center text-gray-500">
        Invoice not found
      </div>
    );
  }

  /** -----------------------------------------
   * Print
   ------------------------------------------ */
  const handlePrint = () => {
    window.print();
  };

  /** -----------------------------------------
   * Download PDF (YOUR PATTERN)
   ------------------------------------------ */
  const downloadPDF = async () => {
    const element = reportRef.current;
    if (!element) return;

    try {
      setIsExporting(true);
      element.classList.add("pdf-mode");

      const canvas = await html2canvas(element, {
        scale: 2,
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

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position -= pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      pdf.save(`Invoice-${invoice.invoice_number}.pdf`);
    } finally {
      element.classList.remove("pdf-mode");
      setIsExporting(false);
    }
  };

  /** -----------------------------------------
   * UI
   ------------------------------------------ */
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6 mt-5">
      {/* Actions */}
      <div className="no-print flex justify-end">
        {!invoice?.payment?.is_paid && (
          <Button
            text={"Pay now"}
            to={`/pay/make-payment/${invoice.reference}`}
          />
        )}
      </div>

      {/* Invoice */}
      <div
        ref={reportRef}
        className="bg-white rounded-xl shadow border overflow-hidden print-border"
      >
        <div className="h-2 bg-primary" />

        <div className="p-8 flex flex-col gap-10">
          {/* Header */}
          <div className="flex justify-between">
            <div>
              <img src="/images/logo-full-h.png" className="h-10" alt="" />
            </div>

            <div className="text-right">
              <h1 className="text-3xl font-bold">INVOICE</h1>
              {invoice?.payment?.is_paid ? (
                <Badge
                  variant="businessplus"
                  className="bg-green-100 rounded-full text-green-800 px-3 text-xs font-medium py-1"
                  color="primary"
                >
                  Paid
                </Badge>
              ) : (
                <Badge
                  variant="businessplus"
                  className="bg-amber-400 rounded-full text-black px-3 text-xs font-medium py-1"
                  color="primary"
                >
                  Unpaid
                </Badge>
              )}
              <p className="text-sm">
                <span className="text-gray-500">Invoice #</span>{" "}
                <span className="font-medium">{invoice.reference}</span>
              </p>
              <p className="text-sm text-gray-500">
                Issued:{" "}
                {new Date(invoice.date_time_added).toLocaleDateString(
                  undefined,
                  {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  },
                )}
              </p>
              {/* <p className="text-sm text-gray-500">Due: {invoice.due_date}</p> */}
            </div>
          </div>

          {/* Bill To */}
          <div>
            <h3 className="text-xs uppercase text-gray-400 mb-2">Bill To</h3>
            <p className="font-semibold">
              {invoice.user.first_name} {invoice.user.last_name}
            </p>
          </div>

          {/* Items */}
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-gray-500">
                <tr>
                  <th className="px-4 py-3 text-left">#</th>
                  <th className="px-4 py-3 text-left">Description</th>
                  <th className="px-4 py-3 text-left">Month</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item, index) => (
                  <tr key={item.id} className="border-t border-gray-200">
                    <td className="px-4 py-3 text-gray-400">{index + 1}</td>
                    <td className="px-4 py-3 font-medium">
                      {item.description}
                    </td>
                    <td className="px-4 py-3 text-gray-500">
                      {new Date(item.billing_month).toLocaleDateString(
                        undefined,
                        {
                          month: "long",
                        },
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      ₦{Number(item.amount).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="ml-auto w-full max-w-xs space-y-2">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>₦{Number(invoice.amount).toLocaleString()}</span>
            </div>

            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total</span>
              <span className="text-primary">
                ₦{Number(invoice.amount).toLocaleString()}
              </span>
            </div>
          </div>

          {/* Pay Now (hidden on print/pdf) */}
        </div>
      </div>
      <div className="flex gap-3">
        <Button onClick={handlePrint} text={"Print"} Icon={Printer} />

        <Button
          onClick={downloadPDF}
          isLoading={isExporting}
          disabled={isExporting}
          text={"Download"}
          Icon={Download}
        />
      </div>
    </div>
  );
}
