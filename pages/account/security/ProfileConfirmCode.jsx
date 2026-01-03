import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";

function ProfileConfirmCode() {
  const { setIsLoading, isLoading } = useLoadingContext();
  const { user } = useUserContext();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [confirmCodeForm, setConfirmCodeForm] = useState({
    code: "",
    email: user.email,
  });

  // Countdown state
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let countdown;
    if (timer > 0) {
      countdown = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(countdown);
  }, [timer]);
  const submitCode = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/auth/confirm-code",
      data: confirmCodeForm,
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          toast.success("Code verified successfully");
          navigate(state.url, { state: confirmCodeForm, replace: true });
        } else if (response.error) {
          toast.error(response.error);
        }
      },
      onError: (response) => {
        toast.error(response.error);
      },
    });
  };

  const resendCode = () => {
    submitRequest({
      url: "/auth/code/request",
      data: confirmCodeForm,
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        if (response.status === "success") {
          toast.success("Code resent successfully");
          setTimer(60); // start 1-minute countdown
        } else if (response.error) {
          toast.error(response.error);
        }
      },
      onError: (response) => {
        toast.error(response.error);
      },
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
            <Button isLoading={isLoading} disabled={isLoading} text={"Confirm code"} textColor={"text-white"} />
          </div>
        </form>
        <div className="mt-5 text-sm">
          <p>
            Didn’t receive code?{" "}
            {timer > 0 ? (
              <span className="text-gray-500">Resend in {timer}s</span>
            ) : (
              <button
                className="text-blue-500 cursor-pointer hover:underline"
                onClick={resendCode}
                disabled={isLoading}
              >
                Resend
              </button>
            )}
          </p>
        </div>
      </div>
    </>
  );
}

export default ProfileConfirmCode;
