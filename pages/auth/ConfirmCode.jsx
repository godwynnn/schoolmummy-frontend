import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import Input from "../../components/Input";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";

function ConfirmCode() {
  document.title = "Confirm Code - SchoolMummy";

  const navigate = useNavigate();
  const { state } = useLocation();
  const [confirmCodeForm, setConfirmCodeForm] = useState({
    code: "",
    email: state.email,
  });
  const { setIsLoading } = useLoadingContext();

  const submitCode = (e) => {
    setIsLoading(() => true);

    e.preventDefault();
    POST({
      url: "/auth/confirm-code",
      body: confirmCodeForm,
    }).then((response) => {
      setIsLoading(() => false);

      if (response.status == "success") {
        toastMessage("success", "Email address verified successfully");
        setIsLoading(() => false);
        navigate("/auth/set-new-password", { state: confirmCodeForm });
      } else if (response.error) {
        toastMessage("error", response.error);
      }
    });
  };

  const resendCode = () => {
    setIsLoading(() => true);
    POST({
      url: "/auth/resend-code",
      body: confirmCodeForm,
    })
      .then((response) => {
        if (response.status == "success") {
          toastMessage("success", "Code resent successfully");
        } else if (response.error) {
          toastMessage("error", response.error);
        }
        setIsLoading(() => false);
      })
      .catch((error) => {
        toastMessage("error", error);

        setIsLoading(() => false);
      });
  };
  return (
    <>
      <div className="text-center">
        <h2 className="mt-10 text-center text-2xl/9 font-semibold tracking-tight text-gray-900">
          Email verification
        </h2>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form onSubmit={submitCode} method="POST" className="space-y-6">
            <div>
              Check your email{" "}
              <span className="font-semibold">{state.email}</span> for 4-digits
              code sent to you.
            </div>
            <div>
              <Input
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
                value={confirmCodeForm.code}
                required={"1"}
              ></Input>
            </div>

            <div>
              <Button
                text={"Confirm code"}
                className={"w-full"}
                textColor={"text-white"}
              />
            </div>
          </form>
        </div>
        <div className="mt-5 text-sm">
          <p>
            Didn't receive code?{" "}
            <button
              className="text-blue-500 cursor-pointer"
              onClick={resendCode}
            >
              Resend
            </button>
          </p>
        </div>
      </div>
    </>
  );
}

export default ConfirmCode;
