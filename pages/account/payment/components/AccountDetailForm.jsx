import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import CustomSelect from "../../../../components/CustomSelect";
import Input from "../../../../components/Input";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { useUserContext } from "../../../../contexts/UserContext";
import { GET, POST } from "../../../../utils/request";

// List of African countries supported by Flutterwave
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
  const { isLoading, setIsLoading } = useLoadingContext();
  const { user, setUser } = useUserContext();
  const { setModalStatus } = useModalContext();
  const [accountVerified, setAccountVerified] = useState(false);

  const [form, setForm] = useState({
    account_name: "",
    account_number: "",
    bank_code: "",
    bank_name: "",
    country: "NG",
  });

  const [banks, setBanks] = useState([]);
  const [verifying, setVerifying] = useState(false);

  // Load user account detail
  useEffect(() => {
    if (user?.account_detail) {
      setForm({
        account_name: user.account_detail.account_name || "",
        account_number: user.account_detail.account_number || "",
        bank_code: user.account_detail.bank_code || "",
        bank_name: user.account_detail.bank_name || "",
        country: user.account_detail.country || "NG",
      });
    }
  }, [user]);

  // Fetch banks whenever country changes
  useEffect(() => {
    if (!form.country) return;
    GET({ url: `/pay/banks?country=${form.country}` })
      .then((res) => {
        if (res.status === "success") {
          setBanks(res.banks);
        } else {
          setBanks([]);
          toast.error("Failed to fetch banks for selected country");
        }
      })
      .catch(() => setBanks([]));
  }, [form.country]);

  // Verify account number
  const verifyAccount = async () => {
    if (!form.account_number || !form.bank_code) return;
    setVerifying(true);
    try {
      const res = await GET({
        url: `/pay/verify-account?account_number=${form.account_number}&bank_code=${form.bank_code}`,
      });
      if (res.status == "success") {
        // toast.success(`Account verified: ${res.data.account_name}`);
        setAccountVerified(true);
        setForm((prev) => ({ ...prev, account_name: res.data.account_name }));
      } else {
        setAccountVerified(false);
        toast.error(res.message || "Account verification failed");
      }
    } catch {
      setAccountVerified(false);
      toast.error("Account verification failed");
    } finally {
      setVerifying(false);
    }
  };
  useEffect(() => {
    const hasAccountNumberChanged =
      form.account_number !== user.account_detail.account_number;
    const hasBankCodeChanged = form.bank_code !== user.account_detail.bank_code;

    if (
      form.account_number?.length === 10 &&
      form.bank_code &&
      (hasAccountNumberChanged || hasBankCodeChanged)
    ) {
      verifyAccount();
    }
  }, [form.account_number, form.bank_code]);

  // Submit form
  const submitForm = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    POST({ url: "/pay/account-details", body: form })
      .then((response) => {
        if (response.status === "success") {
          setAccountDetail(res.data);
          toast.success("Account details saved successfully");
          setModalStatus(false);
        } else if (response.error) {
          toast.error(response.error);
        }
      })
      .catch(() => toast.error("An error occurred while saving"))
      .finally(() => setIsLoading(false));
  };

  return (
    <div>
      <form onSubmit={submitForm} className="space-y-6">
        {/* Country */}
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
            }))
          }
        />

        {/* Bank */}
        <CustomSelect
          label="Bank"
          value={form.bank_code}
          options={banks.map((b) => ({ title: b.name, value: b.code }))}
          onChange={(value) => {
            const bank = banks.find((b) => b.code === value);
            setForm((prev) => ({
              ...prev,
              bank_code: value,
              bank_name: bank?.name || "",
            }));
          }}
        />

        {/* Account Number */}
        <Input
          label="Account Number"
          id="account_number"
          type="text"
          placeholder="Enter account number"
          value={form.account_number}
          required
          onChange={(value) =>
            setForm((prev) => ({ ...prev, account_number: value }))
          }
        />

        {/* Account Name */}
        <Input
          label="Account Name"
          id="account_name"
          type="text"
          placeholder="Account name"
          value={form.account_name}
          required
          disabled
        />

        <div className="flex items-center justify-center">
          <Button
            type="submit"
            text="Save Details"
            disabled={isLoading || verifying || !accountVerified}
          />
        </div>
      </form>
    </div>
  );
}
