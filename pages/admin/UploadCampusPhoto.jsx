import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useLocation, useNavigate } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import InputFileUpload from "../../components/InputFileUpload";

function UploadCampusPhoto() {
  const { user, setUser } = useUserContext();
  const { setSchools } = useSchoolsContext();
  const navigate = useNavigate();
  const { state } = useLocation();

  const [uploadCampusPhotoForm, setUploadCampusPhotoForm] = useState({
    photo: "",
  });

  const { isLoading, setIsLoading } = useLoadingContext();

  const submitUploadCampusPhotoForm = async (e) => {
    e.preventDefault();
    const uploadCampusPhotoFormData = new FormData();
    uploadCampusPhotoFormData.append("photo", uploadCampusPhotoForm.photo);
    uploadCampusPhotoFormData.append("campus_id", state.campus_id);
    PUT({
      url: "/admin/campuses",
      body: uploadCampusPhotoFormData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        setIsLoading(() => false);

        if (response["status"] == "success") {
          toastMessage("success", "Photo uploaded successfully");
          setSchools((_) => response.schools);
          navigate(`/sms/admin/campus/${state.school_id}/${state.campus_id}`);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };
  const [btnDisabled, setBtnStatus] = useState(true);

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(uploadCampusPhotoForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setBtnStatus(() => true);
    else setBtnStatus(() => false);
  }, [uploadCampusPhotoForm]);

  return (
    <section className="">
      <div className="mt-10">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 rounded-2xl"
            style={{
              maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              Upload Campus Photo
            </p>

            <div className="mt-2 rounded-5">
              <p className="mt-1 text-center">
                Add your Campus's Photo to standout.
              </p>
            </div>

            <div className="mt-4 p-3">
              <form
                method="post"
                id="application-form"
                encType="multipart/form-data"
                className="register"
                onSubmit={submitUploadCampusPhotoForm}
              >
                <div className="">
                  <div className="flex flex-col items-center justify-center mt-10">
                    {uploadCampusPhotoForm.photo && (
                      <img
                        className="h-50"
                        src={`${
                          uploadCampusPhotoForm.photo
                            ? URL.createObjectURL(uploadCampusPhotoForm.photo)
                            : ENDPOINT + uploadCampusPhotoForm.photo
                        }`}
                      />
                    )}

                    <div className="mt-4 ">
                      <InputFileUpload
                        placeholder="Select Picture"
                        accept={".jpg,.png"}
                        onChange={(file) =>
                          setUploadCampusPhotoForm((current) => ({
                            ...current,
                            photo: file,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>

                <p className=" mt-10 text-center flex-col flex gap-2">
                  <Button
                    disabled={btnDisabled}
                    className=""
                    name="register"
                    value="Register"
                    text={"Upload Photo"}
                  />

                  <Button
                    onClick={() =>
                      navigate(
                        `/sms/admin/campus/${state.school_id}/${state.campus_id}`
                      )
                    }
                    type={'button'}
                    variant={"text"}
                    text={"Skip"}
                  />
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UploadCampusPhoto;
