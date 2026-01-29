import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { UseInvoicesContext } from "../../../contexts/InvoicesContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import flutterwaveLogo from "../../../src/assets/flutterwave.png";
import paystackLogo from "../../../src/assets/paystack.png";
import { submitRequest } from "../../../utils/submitRequest";

const PaymentOptions = ({
  amount,
  reference,
  user,
  reloadInvoice, // 👈 callback from parent to refresh invoice info
}) => {
  const { isLoading, setIsLoading } = useLoadingContext();
  const navigate = useNavigate();
  const { getInvoices } = UseInvoicesContext();

  // ───────────────────────────────
  // 🔁 HANDLE PAYMENT SUCCESS
  // ───────────────────────────────
  const onPaymentSuccess = async (res, processor) => {
    const url =
      processor === "paystack"
        ? "/pay/confirm/paystack/"
        : "/pay/confirm/flutterwave/";

    submitRequest({
      url,
      method: "POST",
      data:
        processor === "paystack"
          ? { reference: res.reference }
          : {
              transaction_id: res.transaction_id || res.tx_ref,
              reference: res.tx_ref,
            },
      setIsLoading,
      onSuccess: (res) => {
        if (res?.status === "success") {
          toast.success("Payment verified successfully!");

          // 🔄 Reload invoice data after successful verification
          if (typeof reloadInvoice === "function") {
            getInvoices();
            navigate("/account?tab=billing");
          }
        } else {
          toast.error(res.error);
        }
      },
      onError: (res) => {
        toast.error(
          res.error || "Verification failed. Please contact support.",
        );
      },
    });
  };

  // ───────────────────────────────
  // 🟩 PAYSTACK HANDLER
  // ───────────────────────────────
  const handlePaystackPayment = async () => {
    submitRequest({
      url: "/pay/init/paystack/",
      method: "POST",
      data: { reference, amount },
      setIsLoading,
      onSuccess: (res) => {
        if (res?.status == "success" && res.public_key) {
          const handler = window.PaystackPop.setup({
            key: res.public_key,
            email: user.email,
            amount: amount * 100,
            ref: res.reference,
            callback: function (res) {
              toast.success("Payment successful!");
              onPaymentSuccess(res, "paystack");
            },
            onClose: function () {},
          });
          handler.openIframe();
        } else {
          toast.error("Failed to initialize Paystack payment?.");
        }
      },
      onError: (res) => {
        toast.error(res.error || "Unable to start Paystack payment");
      },
    });
  };

  // ───────────────────────────────
  // 🦋 FLUTTERWAVE HANDLER
  // ───────────────────────────────
  const handleFlutterwavePayment = async () => {
    try {
      const response = await submitRequest({
        url: "/pay/init/flutterwave/",
        method: "POST",
        data: { reference, amount, currency: "NGN" },
        setIsLoading,
      });

      if (response?.status === "success" && response.public_key) {
        window.FlutterwaveCheckout({
          public_key: response.public_key,
          tx_ref: response.reference,
          amount: amount,
          currency: "NGN",
          payment_options: "card,banktransfer,ussd",
          customer: {
            email: user.email,
            name: user?.full_name || user?.username,
          },
          customizations: {
            title: "SchoolMummy Invoice Payment",
            description: "Invoice Payment",
            logo: flutterwaveLogo,
          },
          callback: function (res) {
            if (res.status === "successful") {
              toast.success("Payment successful!");
              onPaymentSuccess(res, "flutterwave");
            } else {
              toast.error("Payment not completed.");
            }
          },
          onclose: function () {},
        });
      } else {
        toast.error("Failed to initialize Flutterwave payment?.");
      }
    } catch (error) {
      toast.error("Unable to start Flutterwave payment?.");
    }
  };

  // ───────────────────────────────
  // 🧩 UI
  // ───────────────────────────────
  return (
    <div className="space-y-3">
      <button
        onClick={handlePaystackPayment}
        disabled={isLoading}
        className="flex items-center justify-center w-full bg-[#0A4D8C] hover:bg-[#093B6A] text-white py-2 rounded-lg transition-all gap-2 cursor-pointer"
      >
        <img src={paystackLogo} alt="Paystack" className="h-5" />
        <span>Pay with Paystack</span>
      </button>

      <button
        onClick={handleFlutterwavePayment}
        disabled={isLoading}
        className="flex items-center justify-center w-full bg-[#FF9E0F] hover:bg-[#E68C00] text-black py-2 rounded-lg transition-all gap-2 cursor-pointer"
      >
        <img src={flutterwaveLogo} alt="Flutterwave" className="h-5" />
        <span>Pay with Flutterwave</span>
      </button>
    </div>
  );
};

export default PaymentOptions;
