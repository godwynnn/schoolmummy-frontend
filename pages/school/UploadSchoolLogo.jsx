import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../components/Button";
import InputFileUpload from "../../components/InputFileUpload";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";

export default function UploadSchoolLogo({ school, getSchool }) {
  const { setModalStatus } = useModalContext();

  const [uploadSchoolLogoForm, setUploadSchoolLogoForm] = useState({
    logo: "",
    school_id: school.id,
  });

  const { isLoading, setIsLoading } = useLoadingContext();

  const submitUploadSchoolLogoForm = async (e) => {
    e.preventDefault();

    submitRequest({
      url: "/academy/schools",
      data: uploadSchoolLogoForm,
      method: "PUT",
      asJson: false,
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          toast.success("Logo uploaded successfully");
          setModalStatus(false);
          getSchool();
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      },
      onError: (res) => {
        toast.error(res.error);
      },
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
            disabled={btnDisabled || isLoading}
            className=""
            name="register"
            value="Register"
            text={"Upload Logo"}
          />

          <Button
            onClick={() => setModalStatus(false)}
            variant={"ghost"}
            text={"Skip"}
            type={"button"}
          />
        </p>
      </form>
    </div>
  );
}
