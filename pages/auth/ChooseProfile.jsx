import React, { useState } from "react";
import Button from "../../components/Button";
import { POST } from "../../utils/request";
import { useUserContext } from "../../contexts/UserContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import toastMessage from "../../utils/toast";
import { replace, useNavigate } from "react-router-dom";
import ProfileOption from "../../components/ProfileOption";

function ChooseProfile() {
  document.title = "Choose Profile - SchoolMummy";

  const { user, setUser } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  const navigate = useNavigate();
  const [selectedProfileType, setSelectedProfileType] = useState("");
  if (!user) navigate("/auth/login");
  const chooseProfile = () => {
    setIsLoading(() => true);
    POST({
      url: "/auth/set-profile",
      body: { profile_type: selectedProfileType.name },
    })
      .then((response) => {
        if (response?.status == "success") {
          localStorage.setItem("user", JSON.stringify(response.data));

          setUser(() => response.data);
          toastMessage("success", "Profile set successfully");
          navigate("/", { replace: true });
          setIsLoading(() => false);
        } else if (response.error) {
          toastMessage("error", response.error);
        } else {
          toastMessage("error", "Unknown error");
          setIsLoading(() => false);
        }
      })
      .catch((error) => {
        setIsLoading(() => false);
        toastMessage("error", String(error));
      });
  };
  const teacher = {
    name: "teacher",
    title: "Teacher",
    description:
      "With this profile you will be able to upload scores, mark attendace and do much more.",
  };

  const admin = {
    name: "admin",
    title: "School Administrator",
    description:
      "With this profile you will be able to create schools and campuses, add teachers and students and do much more.",
  };
  return (
    <>
      <div className="pb-3 text-center">
        <p className="text-3xl text-center font-semibold">
          Choose Profile Type
        </p>
        <p className="mt-2 text-sm">Select a profile that applies to you.</p>
      </div>

      <div className="flex flex-col gap-5 mt-5 items-center">
        <ProfileOption
          profile={teacher}
          selected={selectedProfileType}
          setSelectedProfileType={setSelectedProfileType}
        />
        <ProfileOption
          profile={admin}
          selected={selectedProfileType}
          setSelectedProfileType={setSelectedProfileType}
        />
      </div>
        <div className="text-center mt-10">
          <Button
            text={"Submit"}
            className={"w-full"}
            disabled={!selectedProfileType}
            onClick={chooseProfile}
          />
        </div>
    </>
  );
}

export default ChooseProfile;
