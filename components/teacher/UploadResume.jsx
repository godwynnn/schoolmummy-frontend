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

function UploadResume({ teacherProfiles, setTeacherProfiles }) {
  const { user, setUser } = useUserContext();
  const [uploadResumeForm, setUploadResumeForm] = useState({
    cv: "",
  });
  const { setModalStatus } = useModalContext();

  const { setIsLoading } = useLoadingContext();

  const submitUploadResumeForm = (e) => {
    setIsLoading(() => true);
    e.preventDefault();
    const uploadResumeFormData = new FormData();
    uploadResumeFormData.append("cv", uploadResumeForm.cv);
    PUT({
      url: "/teacher/professional",
      body: uploadResumeFormData,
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
        Upload Your Resume
      </p>

      <div className="mt-2 rounded-5">
        <p className="mt-1 text-center text-sm">
          Your Resume will be made public.
        </p>
      </div>

      <div className="mt-4 p-3">
        <form
          method="post"
          id="application-form"
          encType="multipart/form-data"
          className="text-center"
          onSubmit={submitUploadResumeForm}
        >
          <p>{uploadResumeForm.cv.name}</p>
          <div className="mt-5">
            <InputFileUpload
              accept="application/pdf"
              placeholder="Select Resume"
              onChange={(file) =>
                setUploadResumeForm((current) => ({
                  ...current,
                  cv: file,
                }))
              }
            />
          </div>

          <div className="mt-5 text-center">
            <Button
              className=""
              name="register"
              value="Register"
              text={"Upload"}
            />
          </div>
        </form>
      </div>
    </section>
  );
}

export default UploadResume;
