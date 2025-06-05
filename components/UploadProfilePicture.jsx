import React, { useState } from "react";
import { useUserContext } from "../contexts/UserContext";
import Button from "./Button";
import { POST, PUT } from "../utils/request";
import toastMessage from "../utils/toast";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useNavigate } from "react-router-dom";
import { ENDPOINT } from "../utils/env";
import InputFileUpload from "./InputFileUpload";
import { useModalContext } from "../contexts/ModalContext";

function UploadProfilePicture() {
  const { user, setUser } = useUserContext();
  const [uploadProfilePictureForm, setUploadProfilePictureForm] = useState({
    avatar: "",
  });
  const navigate = useNavigate();
  const { setModalStatus } = useModalContext();

  const { setIsLoading } = useLoadingContext();

  const submitUploadProfilePictureForm = (e) => {
    e.preventDefault();
    const uploadProfilePictureFormData = new FormData();
    uploadProfilePictureFormData.append(
      "avatar",
      uploadProfilePictureForm.avatar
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
          toastMessage("success", "Logo uploaded successfully");
          setUser((current) => response.user);
          setModalStatus(()=>({isOpen:false}))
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
        Upload Profile Picture
      </p>

      <div className="mt-2 rounded-5">
        <p className="mt-1 text-center text-sm">
          Add your Profile Picture so your network can easily spot you.
        </p>
      </div>
      <div className="flex justify-center mt-10">
        <img
          className="rounded-full h-20 w-20 "
          src={`${
            uploadProfilePictureForm.avatar
              ? URL.createObjectURL(uploadProfilePictureForm.avatar)
              : ENDPOINT + user.avatar
          }`}
          alt={user.first_name[0]}
        />
      </div>

      <div className="mt-4 p-3">
        <form
          method="post"
          id="application-form"
          encType="multipart/form-data"
          className="text-center"
          onSubmit={submitUploadProfilePictureForm}
        >

          <InputFileUpload
          placeholder='Select Picture'
            onChange={(file) =>
              setUploadProfilePictureForm((current) => ({
                ...current,
                avatar: file,
              }))
            }
          />
          {/* <div className="">
            <div className="mt-4 ">
              <div className="flex items-center justify-center w-full">
                <label
                  for="dropzone-file"
                  className="flex flex-col items-center justify-center w-full border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <svg
                      className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 20 16"
                    >
                      <path
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                      />
                    </svg>
                    <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-semibold">Click to upload</span> or drag
                      and drop
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      SVG, PNG, JPG or GIF (MAX. 800x400px)
                    </p>
                  </div>

                  <Input
                    type="file"
                    label={"Upload Avatar *"}
                    className="hidden"
                    name="school-logo"
                    id={"dropzone-file"}
                    required
                    value={uploadProfilePictureForm.avatar?.fileName}
                    onChange={(file) =>
                      setUploadProfilePictureForm((current) => ({
                        ...current,
                        avatar: file,
                      }))
                    }
                  />
                </label>
              </div>{" "}
            </div>
          </div> */}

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

export default UploadProfilePicture;
