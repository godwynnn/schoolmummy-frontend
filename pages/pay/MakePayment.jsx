import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import NotFound from "../../components/NotFound";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useUserContext } from "../../contexts/UserContext";
import { submitRequest } from "../../utils/submitRequest";
import PaymentOptions from "./components/PaymentOptions";

const MakePayment = () => {
  const [invoice, setInvoice] = useState(null);
  const { isLoading, setIsLoading } = useLoadingContext();
  const { user } = useUserContext();
  const { iid: invoiceId } = useParams();


  document.title = "Pay - SchoolMummy";

  // 🔹 Fetch invoice details (can be reused)
  const fetchInvoiceData = useCallback(() => {
    if (!invoiceId) return;
    submitRequest({
      url: `/pay/invoices?invoice_id=${invoiceId}`,
      method: "GET",
      setIsLoading,
      onSuccess: (response) => {
        if (response.status === "success") {
          setInvoice(response.invoice);
        } else {
          setInvoice(false);
         toast.error("Unable to fetch invoice details.", "error");
        }
      },
      onError: () => {
        setInvoice(false);
        toast.error("Unable to fetch invoice details.", "error");
      },
    });
  }, [invoiceId, setIsLoading]);

  // 🔹 Load invoice on mount
  useEffect(() => {
    fetchInvoiceData();
  }, [fetchInvoiceData]);

  return (
    <div className="p-3">
      <div className="p-6 max-w-lg mx-auto bg-white border border-gray-200 rounded-xl space-y-4">
        <h2 className="text-2xl font-semibold text-center mb-4">
          Complete Your Payment
        </h2>

        {invoice != null ? (
          invoice ? (
            <>
              <div className="text-center mb-4">
                <p className="text-gray-700">
                  Amount: <b>{invoice.amount}</b>
                </p>
                <p className="text-gray-600 text-sm">
                  Reference: 
                </p>
                <p className="break-all text-sm">{invoice.id}</p>
                {invoice.payment?.status === "success" && (
                  <p className="text-green-600 font-medium mt-2">
                    ✅ This invoice has already been paid.
                  </p>
                )}
              </div>

              {invoice.payment?.status !== "success" && (
                <PaymentOptions
                  isLoading={isLoading}
                  user={user}
                  amount={invoice.amount}
                  reference={invoice.id}
                  reloadInvoice={fetchInvoiceData} // 🔁 refreshes after payment verification
                />
              )}
            </>
          ) : (
            <NotFound />
          )
        ) : (
          <CircularLoading />
        )}
      </div>
    </div>
  );
};

export default MakePayment;
