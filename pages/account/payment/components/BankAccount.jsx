import { useEffect, useState } from "react";
import Button from "../../../../components/Button";
import CircularLoading from "../../../../components/CircularLoading";
import { useModalContext } from "../../../../contexts/ModalContext";
import { submitRequest } from "../../../../utils/submitRequest";
import toastMessage from "../../../../utils/toast";
import AccountDetailForm from "./AccountDetailForm";

export default function BankAccount() {
  const [accountDetail, setAccountDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  /* ---------------- Fetch Account Detail ---------------- */
  useEffect(() => {
    fetchAccountDetail();
  }, []);

  const fetchAccountDetail = async () => {
    submitRequest({
      url: "/pay/account-details",
      method: "GET",
      setIsLoading: setLoading,
      onSuccess: (res) => {
        if (res?.data) {
          setAccountDetail(res.data);
        } else {
          setAccountDetail(false);
        }
      },
      onError: () => toastMessage("error", "Failed to fetch account details"),
    });
  };

  if (loading || accountDetail == null) return <CircularLoading />;
  const { setModalStatus } = useModalContext();

  return (
    <div className="space-y-6">
      {/* <h2 className="text-lg font-semibold">Bank Account Details</h2> */}

      {accountDetail ? (
        <div className="bg-white border border-[#cee8e8] rounded-xl p-6 shadow-sm flex flex-col gap-3">
          <p>
            <span className="font-semibold">Account Name:</span>{" "}
            {accountDetail.account_name}
          </p>
          <p>
            <span className="font-semibold">Bank Name:</span>{" "}
            {accountDetail.bank_name}
          </p>
          <p>
            <span className="font-semibold">Account Number:</span>{" "}
            {accountDetail.account_number}
          </p>

          <div className="mt-4">
            <Button
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <AccountDetailForm
                      accountDetail={accountDetail}
                      setAccountDetail={setAccountDetail}
                    />
                  ),
                  title: "Edit Bank Account",
                }))
              }
              text="Edit bank account"
            />
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#cee8e8] rounded-xl p-6 shadow-sm flex flex-col gap-3">
          <p>No bank account linked yet.</p>
          <Button
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: (
                  <AccountDetailForm
                    accountDetail={accountDetail}
                    setAccountDetail={setAccountDetail}
                  />
                ),
                title: (accountDetail ? "Edit" : "Add") + " Bank Account",
              }))
            }
            text="Add Bank Account"
          />
        </div>
      )}
    </div>
  );
}
