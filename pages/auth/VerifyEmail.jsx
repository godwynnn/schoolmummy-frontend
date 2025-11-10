import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import Input from "../../components/Input";
import { useAnonymousUserContext } from "../../contexts/AnonymousUserContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { useUserContext } from "../../contexts/UserContext";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";

function VerifyEmail() {
  document.title = "Verify Your Email - SchoolMummy";

  const { setIsLoading, isLoading } = useLoadingContext();
  const { setUser } = useUserContext();
  const { anonymousUser } = useAnonymousUserContext();
  const navigate = useNavigate();
  const [verifyEmailForm, setVerifyEmailForm] = useState({
    code: "",
    email: anonymousUser?.email,
  });
  const { setSnackBarContext } = useSnackBarContext();

  const submitVerifyEmailForm = (e) => {
    setIsLoading(() => true);
    e.preventDefault();
    POST({
      url: "/auth/verify-email",
      body: verifyEmailForm,
    }).then((response) => {
      setIsLoading(() => false);

      if (response.status == "success") {
        toast.success('Email verified')
        setIsLoading(() => true);
        POST({
          url: "/auth/token",
          body: {
            email: verifyEmailForm.email,
            password: anonymousUser.password,
          },
        })
          .then((response) => {
            if (response.status == "success") {
              setUser(() => response.user);
              GET({ url: "/auth/set-csrf" }).then((response) => {
                if (response.csrftoken)
                  localStorage.setItem("csrfToken", response.csrftoken);
              });
              localStorage.setItem("user", JSON.stringify(response.user));

              setSnackBarContext(() => ({
                isOpen: true,
                message: "Logged in",
              }));

              setIsLoading(() => false);
              navigate("/");
            } else if (response.error) {
              toastMessage("error", response.error);
            }
            setIsLoading(() => false);
          })
          .catch((error) => {
            setIsLoading(() => false);
          });
      } else if (response.error) {
        toastMessage("error", response.error);
      }
    });
  };

  const resendCode = () => {
    setIsLoading(() => true);
    POST({
      url: "/auth/resend-code",
      body: verifyEmailForm,
    })
      .then((response) => {
        if (response.status == "success") {
          toastMessage("success", "Code resent successfully");
        } else if (response.error) {
          toastMessage("error", response.error);
        }
        setIsLoading(false);
      })
      .catch((error) => {
        toastMessage("error", error);

        setIsLoading(() => false);
      });
  };
  return (
    <>
      <p className="mt-10 text-center text-4xl font-semibold text-gray-900">
        Email verification
      </p>
      <div className="sm:mx-auto sm:w-full sm:max-w-sm text-center">
        <form
          onSubmit={submitVerifyEmailForm}
          method="POST"
          className="space-y-6"
        >
          <div>
            Check your email{" "}
            <span className="font-semibold">{anonymousUser?.email}</span> for
            4-digits code sent to you.
          </div>
          <div>
            <Input
              label={"4-digits code"}
              id={"code"}
              type={"text"}
              name={"code"}
              required={"1"}
              placeholder={"Enter 4-digits code"}
              value={verifyEmailForm.code}
              onChange={(value) => {
                setVerifyEmailForm((current) => ({
                  ...current,
                  code: value,
                }));
              }}
            ></Input>
          </div>

          <div>
            <Button
            disabled={!(verifyEmailForm.code && verifyEmailForm.email) || isLoading}
              type={"submit"}
              text={"Confirm code"}
              className={"w-full"}
              textColor={"text-white"}
            />
          </div>
        </form>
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

export default VerifyEmail;
