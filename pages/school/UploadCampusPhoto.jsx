import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import InputFileUpload from "../../components/InputFileUpload";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useUserContext } from "../../contexts/UserContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";

function UploadCampusPhoto() {
  const { user } = useUserContext();
  const { setSchoolProfiles } = useSchoolProfilesContext();
  const navigate = useNavigate();
  const { state } = useLocation();

  const [uploadCampusPhotoForm, setUploadCampusPhotoForm] = useState({
    photo: "",
    school_id: state.school_id,
    campus_id: state.campus_id,
  });
  document.title = 'Upload Campus Photo - SchoolMummy'
  const { isLoading, setIsLoading } = useLoadingContext();
  const [btnDisabled, setBtnStatus] = useState(true);

  const submitUploadCampusPhotoForm = async (e) => {
    e.preventDefault();

    await submitRequest({
      url: "/academy/campuses",
      method: "PUT",
      data: uploadCampusPhotoForm,
      asJson: false, // ensure we send FormData
      setIsLoading,
      onSuccess: (response) => {
        toastMessage("success", "Photo uploaded successfully");
        setSchoolProfiles(() => response.profiles);
        navigate(`/business/school/campus/${state.school_id}/${state.campus_id}`);
      },
      onError: (response) => {
        toastMessage("error", response?.error || "Upload failed");
      },
    });
  };

  useEffect(() => {
    // Disable button if any required field is empty
    const hasEmptyField = Object.values(uploadCampusPhotoForm).some(
      (val) => !val
    );
    setBtnStatus(hasEmptyField);
  }, [uploadCampusPhotoForm]);

  return (
    <section>
      <div className="mt-10">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 rounded-2xl"
            style={{ maxWidth: "550px" }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              Upload Campus Photo
            </p>
            <p className="mt-1 text-center">
              Add your Campus's Photo to standout.
            </p>

            <div className="mt-4 p-3">
              <form
                method="post"
                encType="multipart/form-data"
                onSubmit={submitUploadCampusPhotoForm}
              >
                <div className="flex flex-col items-center justify-center mt-10">
                  {uploadCampusPhotoForm.photo && (
                    <img
                      className="h-50"
                      src={
                        uploadCampusPhotoForm.photo
                          ? URL.createObjectURL(uploadCampusPhotoForm.photo)
                          : uploadCampusPhotoForm.photo
                      }
                      alt="Campus Preview"
                    />
                  )}

                  <div className="mt-4">
                    <InputFileUpload
                      placeholder="Select Picture"
                      accept=".jpg,.png"
                      onChange={(file) =>
                        setUploadCampusPhotoForm((current) => ({
                          ...current,
                          photo: file,
                        }))
                      }
                    />
                  </div>

                  <div className="mt-10 text-center flex-col flex gap-2">
                    <Button
                      disabled={btnDisabled || isLoading}
                      text={isLoading ? "Uploading..." : "Upload Photo"}
                      type="submit"
                    />
                    <Button
                      onClick={() =>
                        navigate(
                          `/campus/${state.school_id}/${state.campus_id}`
                        )
                      }
                      type="button"
                      variant="text"
                      text="Skip"
                    />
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

export default UploadCampusPhoto;
