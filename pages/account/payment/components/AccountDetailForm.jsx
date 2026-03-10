import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import CustomSelect from "../../../../components/CustomSelect";
import Input from "../../../../components/Input";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { useUserContext } from "../../../../contexts/UserContext";
import { submitRequest } from "../../../../utils/submitRequest";

/* ------------------------------------------------------------------
   Flutterwave-supported African countries
------------------------------------------------------------------- */
const AFRICAN_COUNTRIES = [
  { title: "Nigeria", value: "NG" },
  { title: "Ghana", value: "GH" },
  { title: "Kenya", value: "KE" },
  { title: "South Africa", value: "ZA" },
  { title: "Uganda", value: "UG" },
  { title: "Tanzania", value: "TZ" },
  { title: "Rwanda", value: "RW" },
  { title: "Zambia", value: "ZM" },
  { title: "Botswana", value: "BW" },
  { title: "Mozambique", value: "MZ" },
  { title: "Zimbabwe", value: "ZW" },
  { title: "Gambia", value: "GM" },
  { title: "Sierra Leone", value: "SL" },
  { title: "Liberia", value: "LR" },
  { title: "Cameroon", value: "CM" },
  { title: "Benin", value: "BJ" },
  { title: "Senegal", value: "SN" },
  { title: "Côte d'Ivoire", value: "CI" },
  { title: "Togo", value: "TG" },
  { title: "Mali", value: "ML" },
];

export default function AccountDetailForm({ setAccountDetail }) {
  const { setIsLoading, isLoading } = useLoadingContext();
  const { user } = useUserContext();
  const { setModalStatus } = useModalContext();

  const [banks, setBanks] = useState([]);
  const [verifying, setVerifying] = useState(false);
  const [accountVerified, setAccountVerified] = useState(false);

  const [form, setForm] = useState({
    account_name: "",
    account_number: "",
    bank_code: "",
    bank_name: "",
    country: "NG",
  });

  /* ------------------------------------------------------------------
     Load existing account detail
  ------------------------------------------------------------------- */
  useEffect(() => {
    if (!user?.account_detail) return;

    setForm({
      account_name: user.account_detail.account_name || "",
      account_number: user.account_detail.account_number || "",
      bank_code: user.account_detail.bank_code || "",
      bank_name: user.account_detail.bank_name || "",
      country: user.account_detail.country || "NG",
    });

    setAccountVerified(true);
  }, [user]);

  /* ------------------------------------------------------------------
     Fetch banks when country changes
  ------------------------------------------------------------------- */
  useEffect(() => {
    if (!form.country) return;

    submitRequest({
      url: "/pay/banks",
      method: "GET",
      params: { country: form.country },
      onSuccess: (res) => {
        if (res.status === "success") {
          console.log(res)
          setBanks(res.banks || []);
        } else {
          setBanks([]);
          toast.error("Failed to fetch banks");
        }
      },
      onError: () => {
        setBanks([]);
        toast.error("Failed to fetch banks");
      },
    });
  }, [form.country]);

  /* ------------------------------------------------------------------
     Verify account ONLY if bank code or account number changed
  ------------------------------------------------------------------- */
  useEffect(() => {
    if (!form.bank_code) return;
    if (form.account_number?.length !== 10) return;

    const existing = user?.account_detail;

    const shouldVerify =
      !existing || // first-time account setup
      form.account_number !== existing.account_number ||
      form.bank_code !== existing.bank_code;

    if (!shouldVerify) return;

    verifyAccount();
  }, [form.account_number, form.bank_code]);

  const verifyAccount = () => {
    setAccountVerified(false);
    setVerifying(true);

    submitRequest({
      url: "/pay/fw/verify-account",
      method: "GET",
      params: {
        account_number: form.account_number,
        bank_code: form.bank_code,
      },
      onSuccess: (res) => {
        if (res.status === "success") {
          setForm((prev) => ({
            ...prev,
            account_name: res?.data?.account_name,
          }));
          setVerifying(false);
          setAccountVerified(true);
        } else {
          toast.error("Account verification failed");
        }
      },
      onError: () => {
        toast.error("Account verification failed");
      },
      onFinally: () => {
        setVerifying(false);
      },
    });
  };

  /* ------------------------------------------------------------------
     Submit account detail
  ------------------------------------------------------------------- */
  const submitForm = (e) => {
    e.preventDefault();

    submitRequest({
      url: "/pay/fw/account-details",
      method: "POST",
      data: form,
      setIsLoading,
      onSuccess: (res) => {
        if (res.status === "success" && res.data) {
          setAccountDetail(res.data);
          toast.success("Account details saved successfully");
          setModalStatus(false);
        } else {
          toast.error(res.error || "Failed to save account details");
        }
      },
      onError: (res) => {
        toast.error(res?.error || "Failed to save account details");
      },
    });
  };

  /* ------------------------------------------------------------------
     UI
  ------------------------------------------------------------------- */
  return (
    <form onSubmit={submitForm} className="space-y-6">
      <CustomSelect
        label="Country"
        value={form.country}
        options={AFRICAN_COUNTRIES}
        onChange={(value) =>
          setForm((prev) => ({
            ...prev,
            country: value,
            bank_code: "",
            bank_name: "",
            account_name: "",
          }))
        }
      />

      <CustomSelect
        label="Bank"
        value={form.bank_code}
        options={banks.map((b) => ({
          title: b.name,
          value: b.code,
        }))}
        onChange={(value) => {
          
          const bank = banks.find((b) => b.code === value);
          console.log(bank)
          setForm((prev) => ({
            ...prev,
            bank_code: value,
            bank_name: bank?.name || "",
            account_name: "",
          }));
        }}
      />

      <Input
        label="Account Number"
        value={form.account_number}
        placeholder="Enter account number"
        onChange={(value) =>
          setForm((prev) => ({ ...prev, account_number: value }))
        }
        required
      />

      <Input
        label="Account Name"
        value={form.account_name}
        placeholder="Account name"
        disabled
        required
      />

      <Button
        type="submit"
        text="Save Details"
        disabled={isLoading || verifying || !accountVerified}
      />
    </form>
  );
}
