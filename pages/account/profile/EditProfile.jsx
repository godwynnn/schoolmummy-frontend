import { useState } from "react";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useUserContext } from "../../../contexts/UserContext";
import { PUT } from "../../../utils/request";
import toastMessage from "../../../utils/toast";

function EditProfile() {
  const { isLoading, setIsLoading } = useLoadingContext();
  const { user, setUser } = useUserContext();
  const {setModalStatus} = useModalContext()

  const [editProfileForm, setEditProfileForm] = useState({
    first_name: user.first_name,
    last_name: user.last_name,
    phone_number: user.phone_number,
  });
  const submitEditProfileForm = async (e) => {
    setIsLoading(true);
    e.preventDefault();
    PUT({ url: "/auth/user/edit", body: editProfileForm })
      .then((response) => {
        if (response.status == "success") {
          toastMessage("success", "Profile edited successfully");
          setUser(() => response.user);
          localStorage.setItem("user", JSON.stringify(response.user));
          setModalStatus(false)
        } else if (response.error) {
          toastMessage("error", response.error);
        }
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  };
  return (
    <>
     <div className="mt-10">
        <form
          onSubmit={submitEditProfileForm}
          method="POST"
          className="space-y-6"
        >
          <div>
            <Input
              label={"First name"}
              id={"first_name"}
              type={"text"}
              placeholder="Enter first name"
              name={"first_name"}
              required={"1"}
              value={editProfileForm.first_name}
              onChange={(value) => {
                setEditProfileForm((current) => ({
                  ...current,
                  first_name: value,
                }));
              }}
            ></Input>
          </div>
          <div>
            <Input
              label={"Last name"}
              id={"last_name"}
              type={"text"}
              placeholder="Enter your last name"
              name={"last_name"}
              required={"1"}
              value={editProfileForm.last_name}
              onChange={(value) => {
                setEditProfileForm((current) => ({
                  ...current,
                  last_name: value,
                }));
              }}
            ></Input>
          </div>
          <div>
            <Input
              label={"Phone number"}
              id={"phone_number"}
              type={"text"}
              placeholder="Enter your phone number"
              name={"phone_number"}
              value={editProfileForm.phone_number}
              onChange={(value) => {
                setEditProfileForm((current) => ({
                  ...current,
                  phone_number: value,
                }));
              }}
            ></Input>
          </div>

          <div className="flex items-center justify-center">
            <Button
              type={"submit"}
              className={"w-full"}
              text={"Submit"}
            ></Button>
          </div>
        </form>
      </div>
    </>
  );
}

export default EditProfile;
