import { useLoadingContext } from "../../../contexts/LoadingContext";
import flutterwaveLogo from "../../../src/assets/flutterwave.png";
import paystackLogo from "../../../src/assets/paystack.png";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

const PaymentOptions = ({
  amount,
  reference,
  user,
  reloadInvoice, // 👈 callback from parent to refresh invoice info
}) => {

    const {isLoading, setIsLoading} = useLoadingContext()
  // ───────────────────────────────
  // 🔁 HANDLE PAYMENT SUCCESS
  // ───────────────────────────────
  const onPaymentSuccess = async (res, processor) => {
    try {
      const url =
        processor === "paystack"
          ? "/pay/confirm/paystack/"
          : "/pay/confirm/flutterwave/";

      const response = await submitRequest({
        url,
        method: "POST",
        data:
          processor === "paystack"
            ? { reference: res.reference }
            : { transaction_id:res.tx_ref },
            setIsLoading,
      });

      if (response?.status === "success") {
        alert("Payment verified successfully!", "success");

        // 🔄 Reload invoice data after successful verification
        if (typeof reloadInvoice === "function") {
          await reloadInvoice();
        }
      } else {
        alert(response.error);
      }
    } catch (error) {
      alert("Verification failed. Please contact support.", "error");
    }
  };

  // ───────────────────────────────
  // 🟩 PAYSTACK HANDLER
  // ───────────────────────────────
  const handlePaystackPayment = async () => {
    try {
      const response = await submitRequest({
        url: "/pay/init/paystack/",
        method: "POST",
        data: { reference, amount },
        setIsLoading
      });

      if (response?.status === "success" && response.public_key) {
        const handler = window.PaystackPop.setup({
          key: response.public_key,
          email: user.email,
          amount: amount * 100,
          ref: response.reference,
          callback: function (res) {
            toastMessage("Payment successful!", "success");
            onPaymentSuccess(res, "paystack");
          },
          onClose: function () {
            toastMessage("Payment window closed.", "info");
          },
        });
        handler.openIframe();
      } else {
        toastMessage("Failed to initialize Paystack payment.", "error");
      }
    } catch (error) {
      toastMessage("Unable to start Paystack payment.", "error");
    }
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
        setIsLoading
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
              toastMessage("Payment successful!", "success");
              onPaymentSuccess(res, "flutterwave");
            } else {
              toastMessage("Payment not completed.", "warning");
            }
          },
          onclose: function () {
            toastMessage("Payment modal closed.", "info");
          },
        });
      } else {
        toastMessage("Failed to initialize Flutterwave payment.", "error");
      }
    } catch (error) {
      toastMessage("Unable to start Flutterwave payment.", "error");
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
        className="flex items-center justify-center w-full bg-[#0A4D8C] hover:bg-[#093B6A] text-white py-2 rounded-lg transition-all gap-2"
      >
        <img src={paystackLogo} alt="Paystack" className="h-5" />
        <span>Pay with Paystack</span>
      </button>

      <button
        onClick={handleFlutterwavePayment}
        disabled={isLoading}
        className="flex items-center justify-center w-full bg-[#FF9E0F] hover:bg-[#E68C00] text-white py-2 rounded-lg transition-all gap-2"
      >
        <img src={flutterwaveLogo} alt="Flutterwave" className="h-5" />
        <span>Pay with Flutterwave</span>
      </button>
    </div>
  );
};

export default PaymentOptions;
