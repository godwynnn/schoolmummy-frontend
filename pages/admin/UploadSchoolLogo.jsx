import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import InputFileUpload from "../../components/InputFileUpload";

function UploadSchoolLogo() {
  document.title = "Upload Logo - SchoolMummy";
  const { user, setUser } = useUserContext();
  const { setSchoolProfiles } = useSchoolProfilesContext();
  const navigate = useNavigate();
  const param = useParams();
  const schoolId = param.sid;

  const [uploadSchoolLogoForm, setUploadSchoolLogoForm] = useState({
    logo: "",
  });

  const { isLoading, setIsLoading } = useLoadingContext();

  const submitUploadSchoolLogoForm = async (e) => {
    e.preventDefault();
    setIsLoading(true)
    const uploadSchoolLogoFormData = new FormData();
    uploadSchoolLogoFormData.append("logo", uploadSchoolLogoForm.logo);
    uploadSchoolLogoFormData.append("school_id", schoolId);
    PUT({
      url: "/academy/schools",
      body: uploadSchoolLogoFormData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        setIsLoading(() => false);

        if (response["status"] == "success") {
          toastMessage("success", "Logo uploaded successfully");
          setSchoolProfiles((current) => response.profiles);
          navigate(`/schools/${schoolId}`);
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
    Object.entries(uploadSchoolLogoForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setBtnStatus(() => true);
    else setBtnStatus(() => false);
  }, [uploadSchoolLogoForm]);
  return (
    <section className="md:p-3 p-2">
      <div className="">
        <span className="text-2xl font-semibold">Upload School Logo</span>
      </div>

      <div className="mt-10">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 rounded-2xl"
            style={{
              maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              Upload School Logo
            </p>

            <div className="mt-2 rounded-5">
              <p className="mt-1 text-center">
                Add your School's Logo to standout.
              </p>
            </div>

            <div className="mt-4 p-3">
              <form
                method="post"
                id="application-form"
                encType="multipart/form-data"
                className="register"
                onSubmit={submitUploadSchoolLogoForm}
              >
                <div className="">
                  <div className="flex flex-col items-center justify-center mt-10">
                    {uploadSchoolLogoForm.logo && (
                      <img
                        className="h-50"
                        src={`${
                          uploadSchoolLogoForm.logo
                            ? URL.createObjectURL(uploadSchoolLogoForm.logo)
                            : ENDPOINT + uploadSchoolLogoForm.logo
                        }`}
                      />
                    )}

                    <div className="mt-4 ">
                      <InputFileUpload
                        placeholder="Select Picture"
                        accept={".jpg,.png"}
                        onChange={(file) =>
                          setUploadSchoolLogoForm((current) => ({
                            ...current,
                            logo: file,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>

                <p className=" mt-10 items-center flex flex-col gap-2">
                  <Button
                     disabled={btnDisabled}
                    className=""
                    name="register"
                    value="Register"
                    text={"Upload Logo"}
                  />

                  <Button
                    onClick={() => navigate(`/school/${schoolId}`)}
                    variant={"ghost"}
                    text={"Skip"}
                    type={'button'}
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

export default UploadSchoolLogo;
