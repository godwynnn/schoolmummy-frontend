import React, { useState } from "react";
import Button from "../../components/Button";
import { POST } from "../../utils/request";
import { useUserContext } from "../../contexts/UserContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import toastMessage from "../../utils/toast";
import { useNavigate } from "react-router-dom";

function ChooseProfile() {
  document.title = 'Choose Profile - SchoolMummy'

  const { user, setUser } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  const navigate = useNavigate();
  const [profileType, setProfileType] = useState("");
  if (!user) navigate("/auth/login");
  const chooseProfile = () => {
    setIsLoading(() => true);
    POST({
      url: "/auth/set-profile",
      body: { profile_type: profileType },
    })
      .then((response) => {
        if (response?.status == "success") {
          localStorage.setItem("user", JSON.stringify(response.data));

          setUser(() => response.data);
          toastMessage("success", "Profile set successfully");
          navigate("/");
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

  return (
    <>
      <div className="pb-3 text-center">
        <p className="text-3xl text-center font-semibold">
          Choose Profile Type
        </p>
        <p className="mt-2 text-sm">Select a profile that applies to you.</p>
      </div>

      <div className="flex flex-col gap-5 mt-5 items-center">
        <div
          className={`max-w-sm p-3 border border-black rounded-2xl hover:bg-gray-100 ${
            profileType == "student" && "bg-gray-200"
          } cursor-pointer`}
          onClick={() => setProfileType(() => "student")}
        >
          <h5 className="mb-2 text-xl font-semibold tracking-tight text-gray-900 ">
            Student
          </h5>
          <p className="font-normal text-gray-700 text-xs ">
            With this profile you will be able to check your results, join
            classNamees and do much more.
          </p>
        </div>

        <div
          className={`max-w-sm p-3 border border-black rounded-2xl hover:bg-gray-100 ${
            profileType == "teacher" && "bg-gray-200"
          } cursor-pointer`}
          onClick={() => setProfileType(() => "teacher")}
        >
          <h5 className="mb-2 text-xl font-semibold tracking-tight text-gray-900 ">
            Teacher
          </h5>
          <p className="text-xs font-normal text-gray-700 ">
            With this profile you will be able to upload scores, mark attendace
            and do much more.
          </p>
        </div>

        <div
          className={`max-w-sm p-3 border border-black rounded-2xl hover:bg-gray-100 ${
            profileType == "admin" && "bg-gray-200"
          } cursor-pointer`}
          onClick={() => setProfileType(() => "admin")}
        >
          <h5 className="mb-2 text-xl font-semibold tracking-tight text-gray-900 ">
            School Administrator
          </h5>
          <p className="text-xs font-normal text-gray-700 ">
            With this profile you will be able to create schools and campuses,
            add teachers and students and do much more.
          </p>
        </div>
        <div className="text-center">
          <Button
            text={"Submit"}
            disabled={!profileType}
            onClick={chooseProfile}
          />
        </div>
      </div>
    </>
  );
}

export default ChooseProfile;
