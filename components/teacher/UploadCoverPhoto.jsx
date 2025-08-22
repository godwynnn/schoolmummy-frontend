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

function UploadCoverPhoto({ teacherProfiles, setTeacherProfiles }) {
  const { user, setUser } = useUserContext();
  const [uploadCoverPhotoForm, setUploadCoverPhotoForm] = useState({
    cover_photo: "",
  });
  const { setModalStatus } = useModalContext();

  const { setIsLoading } = useLoadingContext();

  const submitUploadCoverPhotoForm = (e) => {
    setIsLoading(() => true);
    e.preventDefault();
    const uploadCoverPhotoFormData = new FormData();
    uploadCoverPhotoFormData.append(
      "cover_photo",
      uploadCoverPhotoForm.cover_photo
    );
    PUT({
      url: "/teacher/professional",
      body: uploadCoverPhotoFormData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        setIsLoading(() => false);

        if (response["status"] == "success") {
          toastMessage("success", "Cover Photo uploaded successfully");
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
        Upload Cover Photo
      </p>

      <div className="mt-2 rounded-5">
        <p className="mt-1 text-center text-sm">
          Add your Cover Photo to engage more audience.
        </p>
      </div>
      <div className="flex justify-center mt-10">
        {uploadCoverPhotoForm.cover_photo && (
          <img
            className="h-50"
            src={`${
              uploadCoverPhotoForm.cover_photo
                ? URL.createObjectURL(uploadCoverPhotoForm.cover_photo)
                : ENDPOINT + teacherProfiles?.professional.profile.cover_photo
            }`}
          />
        )}
      </div>

      <div className="mt-4 p-3">
        <form
          method="post"
          id="application-form"
          encType="multipart/form-data"
          className="text-center"
          onSubmit={submitUploadCoverPhotoForm}
        >
          <InputFileUpload
            placeholder="Select Cover Photo"
            accept={".jpg,.png"}
            onChange={(file) =>
              setUploadCoverPhotoForm((current) => ({
                ...current,
                cover_photo: file,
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

export default UploadCoverPhoto;
