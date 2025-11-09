import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import InputFileUpload from "../../../../components/InputFileUpload";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { ENDPOINT } from "../../../../utils/env";
import { submitRequest } from "../../../../utils/submitRequest";

function UploadCoverPhoto({ professionalProfile, setProfessionalProfile }) {
  const [uploadCoverPhotoForm, setUploadCoverPhotoForm] = useState({
    cover_photo: "",
  });
  const { setModalStatus } = useModalContext();

  const { setIsLoading, isLoading } = useLoadingContext();

  const submitUploadCoverPhotoForm = (e) => {
    e.preventDefault();

    submitRequest({
      url: "/account/professional",
      data: uploadCoverPhotoForm,
      method: "PUT",
      asJson: false,
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          toast.success("Cover Photo uploaded");
          setProfessionalProfile((_) => response.profile);
          setModalStatus(() => ({ isOpen: false }));
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      },
      onError: (response) => {
        toast.error(response.error);
      },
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
                : ENDPOINT + professionalProfile.cover_photo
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
            disabled={isLoading || !uploadCoverPhotoForm.cover_photo}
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
