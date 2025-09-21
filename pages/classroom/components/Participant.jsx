import React from "react";
import { Link } from "react-router-dom";
import { ENDPOINT } from "../../../utils/env";
import CustomBadge from "../../../components/CustomBadge";
import { Button, Dropdown, DropdownItem } from "flowbite-react";
import {
  MoreVertOutlined,
  PersonRemove,
  PersonRemoveOutlined,
} from "@mui/icons-material";
import { submitRequest } from "../../../utils/submitRequest";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";

function Participant({
  participant,
  instructor,
  classroom,
  showMenu,
  setClassroom,
}) {
  const { setSnackBarContext } = useSnackBarContext();
  const { setIsLoading } = useLoadingContext();

  const submitRemoveParticipant = () => {
    submitRequest({
      url: "/classroom/remove-participant",
      method: "PUT",
      data: { classroom_id: classroom.id, user_id: participant.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") setClassroom(response.classroom);
        setSnackBarContext(() => ({
          isOpen: true,
          message: "Participant removed",
        }));
      },
      onError: (err) => {
        toastMessage("error", err?.error || "Something went wrong");
      },
    });
  };

  return (
    <div className="p-2 hover:bg-gray-100 rounded-2xl flex justify-between">
      <Link className="flex-1" to={`/${participant.participantname}`}>
        <div className="flex flex-row items-center gap-3">
          <div className="relative">
            {participant.avatar ? (
              <img
                className="md:w-11 md:h-11 h-11 w-11 mx-auto rounded-full"
                src={ENDPOINT + participant.avatar}
                alt={participant.first_name[0]}
              />
            ) : (
              <div className="md:w-11 md:h-11 h-11 w-11 rounded-full mx-auto bg-blue-50 items-center justify-center flex relative">
                <span className="text-2xl">{participant?.first_name[0]}</span>
              </div>
            )}
          </div>
          <div className="">
            {participant && (
              <p className="font-semibold text-gray-600 leading-none overflow-hidden text-ellipsis">
                {participant.first_name} {participant.last_name}{" "}
                {instructor && <CustomBadge text={"Admin"} />}
              </p>
            )}
            {participant.username && (
              <p className="text-gray-500 overflow-hidden text-ellipsis w-[90%] text-xs">
                @{participant.username}
              </p>
            )}
          </div>
        </div>
      </Link>
      {showMenu && (
        <div className="flex items-center gap-2">
          <Dropdown
            label={
              <Button
                outline
                className="cursor-pointer border-0 hover:bg-gray-100 hover:text-black h-8 w-8 rounded-full p-0"
              >
                <MoreVertOutlined fontSize="small" />
              </Button>
            }
            arrowIcon={false}
            inline
          >
            <DropdownItem
              className="flex items-center gap-2"
              onClick={() => submitRemoveParticipant()}
            >
              <PersonRemoveOutlined sx={{ fontSize: 20, color: "red" }} />
              <span>Remove participant</span>
            </DropdownItem>
          </Dropdown>
        </div>
      )}
    </div>
  );
}

export default Participant;
