import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import InputFileUpload from "../../../../components/InputFileUpload";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { useUserContext } from "../../../../contexts/UserContext";
import { submitRequest } from "../../../../utils/submitRequest";

function UploadResume({ professionalProfile, setProfessionalProfile }) {
  const { user, setUser } = useUserContext();
  const [uploadResumeForm, setUploadResumeForm] = useState({
    cv: "",
  });
  const { setModalStatus } = useModalContext();

  const { setIsLoading, isLoading} = useLoadingContext();

  const submitUploadResumeForm = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/account/professional",
      data: uploadResumeForm,
      method:'PUT',
      asJson:false,
      setIsLoading,
      onSuccess:(response) => {
        if (response["status"] == "success") {
          toast.success("Resume uploaded");
          setProfessionalProfile((_) => response.profile);
          setModalStatus(() => ({ isOpen: false }));
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      },
      onError:(response) => {
        toast.error(response.error || 'Unknown error occured');
      }
    })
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
            disabled={!uploadResumeForm.cv || isLoading}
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
