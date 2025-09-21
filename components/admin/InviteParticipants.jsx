import React, { useEffect, useState } from "react";
import Input from "../Input";
import Button from "../Button";
import CustomSelect from "../CustomSelect";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";

function InviteParticipants({ classroom }) {
  const { setModalStatus } = useModalContext();
  const [inviteParticipantForm, setInviteParticipantForm] = useState({
    classroom_id: classroom.id,
    participant_email: "",
  });
  const { setSnackBarContext } = useSnackBarContext();

  const [btnDisabled, setBtnDisabled] = useState(false);
  const {setIsLoading } = useLoadingContext();

  const submitInviteParticipantForm = (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    POST({
      url: "/classroom/invite",
      body: inviteParticipantForm,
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
      onSubmit={submitInviteParticipantForm}
      className="relative bg-white rounded-lg "
    >
      <div className="">
        <div className="mt-10">
          <Input
            type={"email"}
            value={inviteParticipantForm?.participant_email}
            label={"Participant's Email address"}
            placeholder={"Enter Participant's email address"}
            onChange={(value) =>
              setInviteParticipantForm((current) => ({
                ...current,
                participant_email: value,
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

export default InviteParticipants;
