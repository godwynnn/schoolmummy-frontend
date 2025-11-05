import { FacebookRounded, Instagram, LinkedIn } from "@mui/icons-material";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import Input from "../../../../components/Input";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { submitRequest } from "../../../../utils/submitRequest";

function EditSocial({ professionalProfile, setProfessionalProfile }) {
  const [editSocialForm, setEditSocialForm] = useState({
    instagram_page: professionalProfile?.instagram_page,
    linkedin_page: professionalProfile?.linkedin_page,
    facebook_page: professionalProfile?.facebook_page,
  });
  const { setModalStatus } = useModalContext();

  const [btnDisabled, setBtnDisabled] = useState(false);
  const { setIsLoading } = useLoadingContext();

  useEffect(() => {
    if (
      editSocialForm.instagram_page ||
      editSocialForm.facebook_page ||
      editSocialForm.linkedin_page
    ) {
      setBtnDisabled(() => false);
    } else setBtnDisabled(() => true);
  }, [editSocialForm]);

  const submitEditSocialForm = (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/account/professional",
      data: editSocialForm,
      method:"PUT",
      onSuccess:(response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toast.success("About Me editted successfully");
          setProfessionalProfile((_) => response.profiles);
          setModalStatus(() => ({ isOpen: false }));
        } else if (response.error == "error") {
          toast.error(response["error"]);
        }
      },
      onError:(response) => {
        toast.error(response.error);
      }
    })
  };

  return (
    <form
      onSubmit={submitEditSocialForm}
      className="relative bg-white rounded-lg "
    >
      <div className="mt-3">
        <div className="">
          <label
            for="About-Me"
            className="block mb-2 text-sm font-medium text-gray-900 "
          >
            <Instagram fontSize="small" /> Instagram Handle
          </label>
          <Input
            placeholder={"eg. https://me.instagram.com/me"}
            max_char={1000}
            type={"url"}
            value={editSocialForm?.instagram_page}
            onChange={(value) =>
              setEditSocialForm((current) => ({
                ...current,
                instagram_page: value,
              }))
            }
          />
        </div>
      </div>
      <div className="mt-3">
        <div className="">
          <label
            for="About-Me"
            className="block mb-2 text-sm font-medium text-gray-900 "
          >
            <LinkedIn fontSize="small" /> LinkedIn Handle
          </label>
          <Input
            placeholder={"eg. https://me.linkedin.com/me"}
            max_char={1000}
            type={"url"}
            value={editSocialForm?.linkedin_page}
            onChange={(value) =>
              setEditSocialForm((current) => ({
                ...current,
                linkedin_page: value,
              }))
            }
          />
        </div>
      </div>
      <div className="mt-3">
        <div className="">
          <label
            for="LinkedIn Handle"
            className="block mb-2 text-sm font-medium text-gray-900 "
          >
            <FacebookRounded fontSize="small" /> Facebook Handle
          </label>
          <Input
            placeholder={"eg. https://me.facebook.com/me"}
            max_char={1000}
            type={"url"}
            value={editSocialForm?.facebook_page}
            onChange={(value) =>
              setEditSocialForm((current) => ({
                ...current,
                facebook_page: value,
              }))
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

export default EditSocial;
