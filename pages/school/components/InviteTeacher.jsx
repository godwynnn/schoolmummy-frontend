import { useState } from "react";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { POST } from "../../../utils/request";
import toastMessage from "../../../utils/toast";

function InviteTeacher({ school }) {
  const { setModalStatus } = useModalContext();
  const [inviteTeacherForm, setInviteTeacherForm] = useState({
    school_id: school.id,
    teacher_email: "",
  });

  const [btnDisabled, setBtnDisabled] = useState(false);
  const { isLoading, setIsLoading } = useLoadingContext();
  const { setSnackBarContext } = useSnackBarContext();

  const submitInviteTeacherForm = (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    POST({
      url: "/academy/invite-teacher",
      body: inviteTeacherForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Invitation sent",
          }));
          setModalStatus(() => ({ isOpen: false }));
        } else if (response.error) {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  return (
    <form
      onSubmit={submitInviteTeacherForm}
      className="relative bg-white rounded-lg "
    >
      <div className="">
        <p className="text-center p-3 bg-blue-50 rounded-xl">
          You are about to invite a Teacher to join{" "}
          <span className="font-semibold">{school.name}</span>
        </p>
        <div className="mt-10">
          <Input
            type={"email"}
            value={inviteTeacherForm?.teacher_email}
            label={"Teacher's Email address"}
            placeholder={"Enter Teacher's email address"}
            onChange={(value) =>
              setInviteTeacherForm((current) => ({
                ...current,
                teacher_email: value,
              }))
            }
          />
        </div>
      </div>

      <div className="text-center pt-6 ">
        <Button text={"Send Invite"} disabled={btnDisabled} />
      </div>
    </form>
  );
}

export default InviteTeacher;
