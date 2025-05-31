import { MapPinIcon } from "@heroicons/react/20/solid";
import React, { useState } from "react";
import { BuildingOfficeIcon, UsersIcon } from "@heroicons/react/24/outline";
import { Link, useNavigate } from "react-router-dom";
import LinkButton from "../LinkButton";
import Button from "../Button";
import { useUserContext } from "../../contexts/UserContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function JoinSchoolCard({ school }) {
    const { user, setUser } = useUserContext();
    const { isLoading, setIsLoading } = useLoadingContext();
    const navigate = useNavigate()
  const [hovered, setHovered] = useState(false);
  const [joinSchoolForm , setJoinSchoolForm] = useState({
    school:school.id,
    user:user?.user
  })
  const submitJoinSchoolForm = () => {
    setIsLoading(() => true);

    POST({
      url: "/teacher/join/request",
      body: joinSchoolForm,
    })
      .then((response) => {
        setIsLoading(() => false);
       
        if (response["status"] == "success") {
          toastMessage("success", "Request to join sent successfully");
          navigate("/teacher/dashboard");
        } else if (response["error"]) {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };


  return (
    <div
      onMouseOver={() => setHovered(() => true)}
      onMouseOut={() => setHovered(() => false)}
      className="relative space-y-4 lg:w-[32%] md:w-[45%] sm:w-[45%] w-[100%] sm:flex-row p-5 
  border-gray-200 border rounded-2xl"
    >
      <p className="font-display mb-2 sm:text-lg text-gray-700 w-[90%]">{school.name}</p>{" "}
      <div className="flex flex-row justify-items-center items-center gap-3 m-0">
        <div className="flex justify-center items-center sm:justify-start sm:w-auto w-20 h-20 ">
          <img
            className="w-16 h-16 rounded-full border border-gray-200"
            src={ENDPOINT + school.logo}
          />
        </div>

        <div className="sm:w-auto flex flex-col">
          <div className="md:text-lg text-gray-400 flex flex-col">
            <div className="flex flex-row gap-2 items-center">
              <UsersIcon width={15} color="black" />
              <div className="capitalize  text-sm">{school.gender}</div>
            </div>

            <div className="flex flex-row gap-2 items-center">
              <BuildingOfficeIcon width={15} color="black" />
              <div className="capitalize  text-sm">{school.mode}</div>
            </div>
          </div>
        </div>
      </div>
      {hovered && (
        <div className="w-max absolute top-4 right-4">
          <Button
          onClick={submitJoinSchoolForm}
          text={'Join'}
            className={
              ""
            }
          >
           
          </Button>
        </div>
      )}
    </div>
  );
}

export default JoinSchoolCard;
