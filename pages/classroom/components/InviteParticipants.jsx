import { useState } from "react";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { POST } from "../../../utils/request";
import toastMessage from "../../../utils/toast";
import TeacherAddClassCard from "./TeacherAddClassCard";

function InviteParticipants({ classroom, teacherSchoolProfiles, setClassroom }) {
  const { setModalStatus } = useModalContext();
  const [inviteParticipantForm, setInviteParticipantForm] = useState({
    classroom_id: classroom.id,
    participant_email: "",
  });
  const { setSnackBarContext } = useSnackBarContext();
  const [btnDisabled, setBtnDisabled] = useState(false);
  const { setIsLoading } = useLoadingContext();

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
      className="relative bg-white rounded-lg mt-5 "
    >
      <div>
        <div className="">
          <div className="">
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
          <div className="text-center pt-6 ">
            <Button text={"Send Invite"} disabled={btnDisabled} />
          </div>
        </div>
        <div className="mt-10">
          <p className="text-gray-600 font-medium text-sm px-2">
            From your classrooms
          </p>
          <div className="mt-5">
            {teacherSchoolProfiles?.map((profile) =>
              profile.teacher_class_profiles.map((cls) => (
                <TeacherAddClassCard cls={cls} teacherSchoolProfile={profile} key={cls.id} classroom={classroom} setClassroom={setClassroom} />
              ))
            )}
          </div>
        </div>
      </div>
    </form>
  );
}

export default InviteParticipants;
