import { useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";

function ProfileSetNewEmail() {
  const { user, setUser } = useUserContext();
  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();
  const { state } = useLocation();
  const [newEmailForm, setNewEmailForm] = useState({
    code: state.code,
    email: "",
  });
  const submitNewEmail = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/auth/email/set",
      method:'POST',
      data: newEmailForm,
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          // localStorage.setItem("user", JSON.stringify(response.user));
          toast.success("Email address changed successfully");
          navigate('/account/profile');
        } else if (response.error) {
                  toast.error("error", response.error);

        }
      },
      onError:(response)=>{
                  toast.error(response.error);

      }
    })
      
  };

  return (
    <>
      <h2 className="mt-10 text-center text-2xl/9 font-semibold tracking-tight text-gray-900">
        Change Email
      </h2>

      <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
        <form onSubmit={submitNewEmail} method="POST" className="space-y-6">
          <div>
            <Input
              onChange={(value) => {
                setNewEmailForm((current) => ({
                  ...current,
                  email: value,
                }));
              }}
              value={newEmailForm.email}
              label={"New Email"}
              id={"email"}
              type={"email"}
              name={"email"}
              required={"1"}
              placeholder={"Enter New Email Addess"}
            ></Input>
          </div>
          <div className="text-center">
            <Button text={"Set new email"} textColor={"text-white"} />
          </div>
        </form>
      </div>
    </>
  );
}

export default ProfileSetNewEmail;
