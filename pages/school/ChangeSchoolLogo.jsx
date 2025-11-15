import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import InputFileUpload from "../../components/InputFileUpload";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useUserContext } from "../../contexts/UserContext";
import { ENDPOINT } from "../../utils/env";
import { PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";

function ChangeSchoolLogo() {
  document.title = "Upload Logo - SchoolMummy";
  const { user, setUser } = useUserContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const navigate = useNavigate();
  const param = useParams();
  const schoolId = param.sid;

  const [changeSchoolLogoForm, setChangeSchoolLogoForm] = useState({
    logo: "",
  });

  const { isLoading, setIsLoading } = useLoadingContext();
  const [school, setSchool] = useState(null);

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        () => schoolProfiles.find((s) => s.id == schoolId) || ""
      );
    }
  }, [schoolProfiles, schoolId]);
  const submitChangeSchoolLogoForm = async (e) => {
    setIsLoading(() => true);
    e.preventDefault();
    const changeSchoolLogoFormData = new FormData();
    changeSchoolLogoFormData.append("logo", changeSchoolLogoForm.logo);
    changeSchoolLogoFormData.append("school_id", schoolId);
    PUT({
      url: "/academy/schools",
      body: changeSchoolLogoFormData,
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
          navigate(`/business/school/${schoolId}`);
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
    Object.entries(changeSchoolLogoForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setBtnStatus(() => true);
    else setBtnStatus(() => false);
  }, [changeSchoolLogoForm]);
  return (
    <section className="md:p-3 p-2">
      <div className="mt-10">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 rounded-2xl"
            style={{
              maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              Change School Logo
            </p>

            <div className="mt-2 rounded-5">
              <p className="mt-1 text-center">Upload a new School logo.</p>
            </div>

            <div className="mt-4 p-3">
              <form
                method="post"
                id="application-form"
                encType="multipart/form-data"
                className="register"
                onSubmit={submitChangeSchoolLogoForm}
              >
                <div className="">
                  <div className="flex flex-col items-center justify-center mt-10">
                    {school?.logo && (
                      <>
                      <img
                        className="h-20"
                        src={`${
                         ENDPOINT + school.logo
                        }`}
                      />
                      <p className="text-sm text-gray-600">Current</p>
                      </>
                    )}

                    <div className="mt-4 ">
                      <InputFileUpload
                        placeholder="Select Picture"
                        accept={".jpg,.png"}
                        onChange={(file) =>
                          setChangeSchoolLogoForm((current) => ({
                            ...current,
                            logo: file,
                          }))
                        }
                      />
                    </div>
                    <p className=" mt-10 text-center flex flex-col gap-2">
                      <Button
                        disabled={btnDisabled}
                        className=""
                        name="register"
                        value="Register"
                        text={"Upload Logo"}
                      />
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ChangeSchoolLogo;
