import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import { POST } from "../../../utils/request";
import toastMessage from "../../../utils/toast";

function ProfileConfirmCode() {
  const { setIsLoading } = useLoadingContext();
  const { user, setUser } = useUserContext();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [confirmCodeForm, setConfirmCodeForm] = useState({
    code: "",
    email: state.email,
  });

  const submitCode = (e) => {
    e.preventDefault();
    setIsLoading(true);

    POST({ url: "/auth/confirm-code", body: confirmCodeForm })
      .then((response) => {
        if (response.status == "success") {
          toastMessage("success", "Code verified successfully");
          navigate(state.url, { state: confirmCodeForm, replace: true });
        } else if (response.error) {
          toastMessage("error", response.error);
        }
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  };

  return (
    <>
      <h2 className="mt-10 text-center text-2xl/9 font-semibold tracking-tight text-gray-900">
        Email Verification
      </h2>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm text-center">
        <form onSubmit={submitCode} method="POST" className="space-y-6">
          <div>
            Check your email{" "}
            <span className="font-semibold">{confirmCodeForm.email}</span> for
            4-digits code sent to you.
          </div>
          <div>
            <Input
            value={confirmCodeForm.code}
              onChange={(value) => {
                setConfirmCodeForm((current) => ({
                  ...current,
                  code: value,
                }));
              }}
              label={"4-digits code"}
              id={"code"}
              type={"text"}
              name={"code"}
              required={"1"}
            ></Input>
          </div>

          <div className="text-center">
            <Button text={"Confirm code"} textColor={"text-white"} />
          </div>
        </form>
      </div>
    </>
  );
}

export default ProfileConfirmCode;
