import React, { useEffect, useState } from "react";
import Input from "../Input";
import Button from "../Button";
import CustomSelect from "../CustomSelect";
import { POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import { useModalContext } from "../../contexts/ModalContext";
import { CheckIcon } from "@heroicons/react/24/outline";
import { Cancel, CheckOutlined } from "@mui/icons-material";
import { useUserContext } from "../../contexts/UserContext";

function EditUsername({ teacherProfiles, setTeacherProfiles }) {
  const [editUsernameForm, setEditUsernameForm] = useState({
    username: teacherProfiles?.professional.profile.username,
  });
  const { setModalStatus } = useModalContext();
  const { user, setUser } = useUserContext();

  const [usernameIsAvailable, setUsernameIsAvailable] = useState(null);
  const [btnDisabled, setBtnDisabled] = useState(false);
  const { setIsLoading } = useLoadingContext();

  useEffect(() => {
    if (!editUsernameForm.username) setBtnDisabled(() => true);
    else setBtnDisabled(() => false);
  }, [editUsernameForm]);

  const submitEditUsernameForm = (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    POST({
      url: "/auth/change-username",
      body: editUsernameForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Username editted successfully");
          setUser((_) => response.user);
          setModalStatus(() => ({ isOpen: false }));
        } else if (response.error == "error") {
          // toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };
  const submitCheckUsernameForm = () => {
    setIsLoading(() => true);
    POST({
      url: "/auth/check-username",
      body: editUsernameForm,
    })
      .then((response) => {
        setIsLoading(() => false);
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
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  useEffect(() => {
    setUsernameIsAvailable(null)
    if(editUsernameForm.username) submitCheckUsernameForm();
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

      <div className="text-center pt-6 space-x-3 rtl:space-x-reverse border-t mt-5 border-gray-200 rounded-b ">
        <Button text={"Save Username"} disabled={btnDisabled} />
      </div>
    </form>
  );
}

export default EditUsername;
