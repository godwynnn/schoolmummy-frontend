import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useModalContext } from "../../contexts/ModalContext";
import InputFileUpload from "../InputFileUpload";
import Button from "../Button";
import { useUserContext } from "../../contexts/UserContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { ENDPOINT } from "../../utils/env";

function UploadIntroVideo({ teacherProfiles, setTeacherProfiles }) {
  const { user, setUser } = useUserContext();
  const [uploadIntroVideoForm, setUploadIntroVideoForm] = useState({
    intro_video: "",
  });
  const { setModalStatus } = useModalContext();

  const { setIsLoading } = useLoadingContext();

  const submitUploadIntroVideoForm = (e) => {
    setIsLoading(() => true);
    e.preventDefault();
    const uploadIntroVideoFormData = new FormData();
    uploadIntroVideoFormData.append(
      "intro_video",
      uploadIntroVideoForm.intro_video
    );
    PUT({
      url: "/academy/professional",
      body: uploadIntroVideoFormData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        setIsLoading(() => false);

        if (response["status"] == "success") {
          toastMessage("success", "Intro Video uploaded successfully");
          setTeacherProfiles((_) => response.profiles);
          setModalStatus(() => ({ isOpen: false }));
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  return (
    <section className="">
      <p className="text-center text-2xl font-semibold mt-5">
        Upload Self Introduction Video
      </p>

      <div className="mt-2 rounded-5">
        <p className="mt-1 text-center text-sm">
          Add your Self Introduction Video so employers can hear directly from you.
        </p>
      </div>
      <div className="flex justify-center mt-10">
        <video
        controls
          className="h-50"
          src={`${
            uploadIntroVideoForm.intro_video
              ? URL.createObjectURL(uploadIntroVideoForm.intro_video)
              : ENDPOINT + teacherProfiles.professional.profile.intro_video
          }`}
        />
      </div>

      <div className="mt-4 p-3">
        <form
          method="post"
          id="application-form"
          encType="multipart/form-data"
          className="text-center"
          onSubmit={submitUploadIntroVideoForm}
        >
          <InputFileUpload
            placeholder="Select Video"
            accept={'.mp4'}
            onChange={(file) =>
              setUploadIntroVideoForm((current) => ({
                ...current,
                intro_video: file,
              }))
            }
          />
       
          <p className=" mt-10 text-center">
            <Button
              className=""
              name="register"
              value="Register"
              text={"Upload"}
            />
          </p>
        </form>
      </div>
    </section>
  );
}

export default UploadIntroVideo;
