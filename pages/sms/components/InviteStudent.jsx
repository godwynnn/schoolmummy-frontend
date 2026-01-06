import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { POST } from "../../../utils/request";
import toastMessage from "../../../utils/toast";

function InviteStudent({ school }) {
  const { setModalStatus } = useModalContext();
  const [inviteStudentForm, setInviteStudentForm] = useState({
    school_id: school.id,
    student_email: "",
  });

  const [btnDisabled, setBtnDisabled] = useState(false);
  const { isLoading, setIsLoading } = useLoadingContext();
  const { setSnackBarContext } = useSnackBarContext();

  const submitInviteStudentForm = (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    POST({
      url: "/academy/invite-student",
      body: inviteStudentForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
        toast.success("Invitation sent")
          setModalStatus(() => ({ isOpen: false }));
        } else if (response.error) {
          toastMessage("error", response["error"]);
        }
      })
      .catch((res) => {
       toast.error(res.error || 'An error occured');
        setIsLoading(() => false);
      });
  };

  return (
    <form
      onSubmit={submitInviteStudentForm}
      className="relative bg-white rounded-lg p-5 "
    >
      <div className="">
        {/* <p className="text-center p-3 bg-blue-50 rounded-xl">
          You are about to invite a Student to join{" "}
          <span className="font-semibold">{school.name}</span>
        </p> */}
        <div className="">
          <Input
            type={"email"}
            value={inviteStudentForm?.student_email}
            label={"Student's Email address"}
            placeholder={"Enter Student's email address"}
            onChange={(value) =>
              setInviteStudentForm((current) => ({
                ...current,
                student_email: value,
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

export default InviteStudent;
