import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import Input from "../../../../components/Input";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { submitRequest } from "../../../../utils/submitRequest";

function EditAboutMe({ professionalProfile, setProfessionalProfile }) {
  const [editAboutMeForm, setEditAboutMeForm] = useState({
    about: professionalProfile?.about,
  });
  const { setModalStatus } = useModalContext();

  const [btnDisabled, setBtnDisabled] = useState(false);
  const { setIsLoading } = useLoadingContext();

  useEffect(() => {
    if (!editAboutMeForm.about) setBtnDisabled(() => true);
    else setBtnDisabled(() => false);
  }, [editAboutMeForm]);

  const submitEditAboutMeForm = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/account/professional",
      method: "PUT",
      data: editAboutMeForm,
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toast.success("About Me edited");
          setProfessionalProfile((_) => response.profile);
          setModalStatus(() => ({ isOpen: false }));
        } else if (response.error) {
          toast.error(response.error || "Unknown error occurred");
        }
      },
      onError: (response) => {
        toast.error(response.error || "Unknown error occurred");
      },
    });
  };

  return (
    <form
      onSubmit={submitEditAboutMeForm}
      className="relative bg-white rounded-lg "
    >
      <div className="mt-3">
        <div className="">
          <label
            for="About-Me"
            className="block mb-2 text-sm font-medium text-gray-900 "
          >
            About Me
          </label>
          <Input
            max_char={999}
            type={"textarea"}
            value={editAboutMeForm?.about}
            onChange={(value) =>
              setEditAboutMeForm((current) => ({ about: value }))
            }
          />
        </div>
      </div>

      <div className="text-center pt-6 space-x-3 rtl:space-x-reverse border-t mt-5 border-gray-200 rounded-b ">
        <Button text={"Save About Me"} disabled={btnDisabled} />
      </div>
    </form>
  );
}

export default EditAboutMe;
