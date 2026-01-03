import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import Input from "../../components/Input";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { submitRequest } from "../../utils/submitRequest";

function SetNewPassword() {
  document.title = "Set New Password - SchoolMummy";

  const navigate = useNavigate();
  const { state } = useLocation();
  const [newPasswordForm, setNewPasswordForm] = useState({
    code: state.code,
    password: "",
    email: state.email,
  });
  const { setIsLoading } = useLoadingContext();
  const submitNewPassword = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/auth/change-password",
      data: newPasswordForm,
      setIsLoading,
      onSuccess: (response) => {
         if (response.status == "success") {
          toast.success("Password changed successfully");
          navigate("/account/profile");
        } else if (response.error) {
          toast.error(response.error);
        }
      },
      onError:(response)=>{
          toast.error(response.error);

      }
    })
      
  };

  return (
    <>
      <div className="text-center ">
        <h2 className="text-3xl font-semibold tracking-tight text-gray-900">
          Set New Password
        </h2>
        <p className="text-sm">Enter new Password below.</p>
      </div>
      <div className="sm:mx-auto sm:w-full sm:max-w-sm text-center mt-10">
        <form onSubmit={submitNewPassword} method="POST" className="space-y-6">
          <div>
            <Input
              onChange={(value) => {
                setNewPasswordForm((current) => ({
                  ...current,
                  password: value,
                }));
              }}
              label={"New password"}
              id={"password"}
              type={"password"}
              name={"password"}
              required={"1"}
              value={newPasswordForm.password}
            ></Input>
          </div>
          <div>
            <Button
              text={"Set new password"}
              className={"w-full"}
              textColor={"text-white"}
            />
          </div>
        </form>

        <p className="mt-10 text-center text-sm/6 text-gray-500">
          Remembered your password?{" "}
          <Link
            to="/auth/login"
            className="font-semibold text-indigo-600 hover:text-indigo-500"
          >
            Login
          </Link>
        </p>
      </div>
    </>
  );
}

export default SetNewPassword;
