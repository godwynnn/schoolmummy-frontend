import React, { useState } from "react";
import Input from "../../../components/Input";
import { Link, useNavigate } from "react-router-dom";
import {  PUT } from "../../../utils/request";
import toastMessage from "../../../utils/toast";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import Button from "../../../components/Button";

function EditProfile() {
  const { isLoading, setIsLoading } = useLoadingContext();
  const { user, setUser } = useUserContext();
  const [editProfileForm, setEditProfileForm] = useState({
    first_name: user.first_name,
    last_name: user.last_name,
  });
  const navigate = useNavigate();
  const submitEditProfileForm = async (e) => {
    setIsLoading(true);
    e.preventDefault();
    PUT({ url: "/auth/user/edit", body: editProfileForm })
      .then((response) => {
        if (response.status == "success") {
          toastMessage("success", "Profile edited successfully");
          setUser(() => response.user)            
          localStorage.setItem("user", JSON.stringify(response.user));
          navigate(-1);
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
      <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            alt="Your Company"
            src="/images/lyron_logo.png"
            className="mx-auto h-10 w-30"
          />
          <h2 className="mt-10 text-center text-2xl/9 font-semibold tracking-tight text-gray-900">
            Edit Profile
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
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
                    first_name:value,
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
              <Button
                type={"submit"}
                className={"w-full"}
                text={"Submit"}
              ></Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default EditProfile;
