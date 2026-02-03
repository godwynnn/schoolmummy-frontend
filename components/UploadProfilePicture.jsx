import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useModalContext } from "../contexts/ModalContext";
import { useUserContext } from "../contexts/UserContext";
import { ENDPOINT } from "../utils/env";
import { PUT } from "../utils/request";
import Button from "./Button";
import InputFileUpload from "./InputFileUpload";

function UploadProfilePicture() {
  const { user, setUser } = useUserContext();
  const [uploadProfilePictureForm, setUploadProfilePictureForm] = useState({
    avatar: "",
  });
  const navigate = useNavigate();
  const { setModalStatus } = useModalContext();

  const { setIsLoading, isLoading } = useLoadingContext();

  const submitUploadProfilePictureForm = (e) => {
    e.preventDefault();
    const uploadProfilePictureFormData = new FormData();
    uploadProfilePictureFormData.append(
      "avatar",
      uploadProfilePictureForm.avatar,
    );
    PUT({
      url: "/auth/upload-avatar",
      body: uploadProfilePictureFormData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        setIsLoading(() => false);

        if (response["status"] == "success") {
          toast.success("Logo uploaded successfully");
          setUser((current) => response.user);
          setModalStatus(() => false);
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      })
      .catch((error) => {
        toast.error(error);
        setIsLoading(() => false);
      });
  };

  return (
    <section className="">
      <div className="mt-2 rounded-5">
        <p className="mt-1 text-center text-sm">
          Add your profile picture so your network can easily spot you.
        </p>
      </div>
      <div className="flex justify-center mt-10">
        {user.avatar || uploadProfilePictureForm.avatar ? (
          <img
            className="rounded-full h-20 w-20 "
            src={`${
              uploadProfilePictureForm.avatar
                ? URL.createObjectURL(uploadProfilePictureForm.avatar)
                : ENDPOINT + user.avatar
            }`}
            alt={user.first_name[0]}
          />
        ) : (
          <div className="md:w-20 md:h-20 h-20 w-20 rounded-full mx-auto bg-blue-50 items-center justify-center flex relative">
            <span className="text-2xl">{user?.first_name[0]}</span>
          </div>
        )}
      </div>

      <div className="mt-4 p-3 flex items-center justify-center">
        <form
          method="post"
          id="application-form"
          encType="multipart/form-data"
          className="text-center"
          onSubmit={submitUploadProfilePictureForm}
        >
          <InputFileUpload
            placeholder="Select Picture"
            onChange={(file) =>
              setUploadProfilePictureForm((current) => ({
                ...current,
                avatar: file,
              }))
            }
          />

          <p className=" mt-10 text-center">
            <Button
              className=""
              isLoading={isLoading}
              disabled={isLoading || !uploadProfilePictureForm.avatar}
              text={"Upload"}
            />
          </p>
        </form>
      </div>
    </section>
  );
}

export default UploadProfilePicture;
