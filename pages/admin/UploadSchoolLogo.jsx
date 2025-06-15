import React, { useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";

function UploadSchoolLogo() {
  document.title = 'Upload Logo - SchoolMummy'
  const { user, setUser } = useUserContext();
  const { setSchools } = useSchoolsContext();
  const navigate = useNavigate();
  const param = useParams() 
  const schoolId = param.sid

  const [uploadSchoolLogoForm, setUploadSchoolLogoForm] = useState({
    logo: "",
  });

  const { isLoading, setIsLoading } = useLoadingContext();

  const submitUploadSchoolLogoForm = async (e) => {
    e.preventDefault();
    const uploadSchoolLogoFormData = new FormData();
    uploadSchoolLogoFormData.append("logo", uploadSchoolLogoForm.logo);
    uploadSchoolLogoFormData.append("school_id", schoolId);
    PUT({
      url: "/admin/schools",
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
          setSchools((current) => response.schools);
          navigate(`/sms/admin/school/${schoolId}`);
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
      <div className="">
        <span className="text-2xl font-semibold">
          Upload School Logo
        </span>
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

                    <div className="mt-4 ">
                      <Input
                        type="file"
                        label={"Upload School Logo *"}
                        className=""
                        name="school-logo"
                        required
                        value={uploadSchoolLogoForm.logo?.fileName}
                        onChange={(file) =>
                          setUploadSchoolLogoForm((current) => ({
                            ...current,
                            logo: file,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <p className=" mt-10 text-center">
                    <Button
                      className=""
                      name="register"
                      value="Register"
                      text={"Upload Logo"}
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
