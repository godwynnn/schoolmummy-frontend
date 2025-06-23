import React, { useEffect, useState } from "react";
import Input from "../Input";
import Button from "../Button";
import CustomSelect from "../CustomSelect";
import { POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import { useModalContext } from "../../contexts/ModalContext";

function EditAboutMe({ teacherProfiles, setTeacherProfiles }) {
  const [editAboutMeForm, setEditAboutMeForm] = useState({
    about: teacherProfiles?.professional.profile.about,
  });
  const { setModalStatus } = useModalContext();

  const [btnDisabled, setBtnDisabled] = useState(false);
  const { setIsLoading } = useLoadingContext();

  useEffect(() => {
    if (
     
      !editAboutMeForm.about
    )
      setBtnDisabled(() => true);
    else setBtnDisabled(() => false);
  }, [editAboutMeForm]);

  const submitEditAboutMeForm = (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    PUT({
        url: "/teacher/professional",
      body: editAboutMeForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "About Me editted successfully");
          setTeacherProfiles((_) => response.profiles);
          setModalStatus(()=>({isOpen:false}))
        } else if (response.error == "error") {
          // toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };


  return (
    <form
      onSubmit={submitEditAboutMeForm}
      className="relative bg-white rounded-lg "
    >
      <div className="mt-3">
        <div className="">
          <label
            for="About-Me"
            className="block mb-2 text-sm font-medium text-gray-900 "
          >
            About Me
          </label>
          <Input
          max_char={999}
            type={"textarea"}
            value={editAboutMeForm?.about}
            onChange={(value) =>
              setEditAboutMeForm((current) => ({ about: value }))
            }
          />
        </div>
      </div>

      <div className="text-center pt-6 space-x-3 rtl:space-x-reverse border-t mt-5 border-gray-200 rounded-b ">
        <Button text={"Save About Me"} disabled={btnDisabled} />
      </div>
    </form>
  );
}

export default EditAboutMe;
