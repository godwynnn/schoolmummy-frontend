import { Cancel, CheckOutlined } from "@mui/icons-material";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import Input from "../../../../components/Input";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { useUserContext } from "../../../../contexts/UserContext";
import { submitRequest } from "../../../../utils/submitRequest";

function EditUsername({ professionalProfile, setProfessionalProfile }) {
  const [editUsernameForm, setEditUsernameForm] = useState({
    username: professionalProfile.username,
  });
  const { setModalStatus } = useModalContext();
  const { user, setUser } = useUserContext();

  const [usernameIsAvailable, setUsernameIsAvailable] = useState(null);
  const [btnDisabled, setBtnDisabled] = useState(false);
  const { setIsLoading, isLoading } = useLoadingContext();

  useEffect(() => {
    if (!editUsernameForm.username) setBtnDisabled(() => true);
    else setBtnDisabled(() => false);
  }, [editUsernameForm]);

  const submitEditUsernameForm = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/account/professional",
      data: editUsernameForm,
      method:"PUT",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toast.success("Username edited");
          setProfessionalProfile((_) => response.profile);
          setModalStatus(() => ({ isOpen: false }));
        } else if (response.error == "error") {
          toast.error(response.error);
        }
      },
      onError: (response) => {
        toast.error(response.error);
      },
    });
  };
  const submitCheckUsernameForm = () => {
    submitRequest({
      url: "/account/professional/check-username",
      data: editUsernameForm,
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          if (response.exist) {
            setBtnDisabled(true);
            setUsernameIsAvailable(false);
          } else {
            setBtnDisabled(false);
            setUsernameIsAvailable(true);
          }
        } else if (response.error == "error") {
          // toastMessage("error", response["error"]);
        }
      },
      onError: (response) => {
        toast.error(response.error);
      },
    });
  };

  useEffect(() => {
    setUsernameIsAvailable(null);
    if (editUsernameForm.username) submitCheckUsernameForm();
  }, [editUsernameForm.username]);
  return (
    <form
      onSubmit={submitEditUsernameForm}
      className="relative bg-white rounded-lg "
    >
      <div className="mt-3">
        <div className="">
          <label
            for="Username"
            className="block mb-2 text-sm font-medium text-gray-900 "
          >
            Username
          </label>
          <Input
            max_char={50}
            type={"text"}
            value={editUsernameForm?.username}
            onChange={(value) =>
              setEditUsernameForm((current) => ({ username: value }))
            }
          />
          <div className="h-10">
            {usernameIsAvailable != null ? (
              usernameIsAvailable ? (
                <p className="text-green-600 flex items-center gap-1 text-sm">
                  <i>Username is available</i>
                  <CheckOutlined fontSize={"small"} />{" "}
                </p>
              ) : (
                <p className="text-red-600 flex items-center gap-1 text-sm">
                  <i>Username is taken</i>
                  <Cancel fontSize={"small"} />{" "}
                </p>
              )
            ) : (
              ""
            )}
          </div>
        </div>
      </div>

      <div className="text-center pt-6 space-x-3 rtl:space-x-reverse border-t mt-5 border-gray-200 rounded-b ">
        <Button text={"Save Username"} disabled={btnDisabled || isLoading} />
      </div>
    </form>
  );
}

export default EditUsername;
