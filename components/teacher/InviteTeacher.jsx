import React, { useEffect, useState } from "react";
import Input from "../Input";
import Button from "../Button";
import Select from "../Select";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";

function InviteTeacher({ school, campus }) {
  console.log(campus)
  const {
    setModalStatus,
  } = useModalContext();
  const [inviteTeacherForm, setInviteTeacherForm] = useState({
    school_id: school.id,
    campus_id:campus?.id,
    teacher_email: '',
  });

  console.log(inviteTeacherForm)

  const [btnDisabled, setBtnDisabled] = useState(false);
  const { isLoading, setIsLoading } = useLoadingContext();


  const submitInviteTeacherForm = (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    POST({
      url: "/teacher/invite-teacher",
      body: inviteTeacherForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Invitation sent successfully");
          setModalStatus(()=>({isOpen:false}))
        } else if (response.error == "error") {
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
        <p className="text-center p-3 bg-blue-50 rounded-xl">You are about to invite a Teacher to join <span className="font-semibold">{school.name}</span></p>
        <div className="mt-10">

          <Input
            type={"email"}
            value={inviteTeacherForm?.teacher_email}
            label={"Teacher's Email address"}
            placeholder={"Enter Teacher's email address"}
            onChange={(value) =>
              setInviteTeacherForm((current) => ({ ...current, teacher_email: value }))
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
