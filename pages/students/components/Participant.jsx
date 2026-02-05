import { Button, Dropdown, DropdownItem } from "flowbite-react";
import { MoreVertical, UserX } from "lucide-react";
import { Link } from "react-router-dom";
import CustomBadge from "../../../components/CustomBadge";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { ENDPOINT } from "../../../utils/env";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

function Participant({
  participant,
  classroom,
  profile,
  isAdmin,
  isTeacher,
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
        if (response.status === "success") setClassroom(response.classroom);
        setSnackBarContext(() => ({
          isOpen: true,
          message: "Participant removed",
        }));
      },
      onError: (err) => {
        toastMessage(
          "error",
          err?.error || "An error occurred. Try again later",
        );
      },
    });
  };

  return (
    <div className="p-2 hover:bg-gray-50 flex justify-between items-center transition-colors duration-150 rounded-md">
      {/* PARTICIPANT INFO */}
      <Link
        className="flex-1"
        to={`/sms/schools/${profile.school.id}/student/profile/${profile.user.id}`}
      >
        <div className="flex flex-row items-center gap-3">
          <div className="relative">
            {participant.avatar ? (
              <img
                className="w-9 h-9 rounded-full object-cover"
                src={ENDPOINT + participant.avatar}
                alt={participant.first_name?.[0]}
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-sky-100 flex items-center justify-center">
                <span className="text-sm font-medium text-sky-800">
                  {participant?.first_name?.[0]}
                </span>
              </div>
            )}
          </div>

          <div>
            {participant && (
              <p className="font-semibold text-gray-800 truncate">
                {participant.first_name} {participant.last_name}{" "}
                {(isAdmin || isTeacher) && <CustomBadge text="Teacher" />}
              </p>
            )}
            {/* {participant.username && (
              <p className="text-gray-500 text-xs truncate">@{participant.username}</p>
            )} */}
          </div>
        </div>
      </Link>

      {/* MENU */}
      {showMenu && (
        <div className="flex items-center gap-2">
          <Dropdown
            label={
              <Button
                color="light"
                size="xs"
                className="border-0 hover:bg-gray-100 text-gray-600 h-8 w-8 rounded-full p-0 flex items-center justify-center"
              >
                <MoreVertical size={18} />
              </Button>
            }
            arrowIcon={false}
            inline
          >
            <DropdownItem
              className="flex items-center gap-2 text-red-600 hover:bg-red-50"
              onClick={submitRemoveParticipant}
            >
              <UserX size={18} />
              <span>Remove</span>
            </DropdownItem>
          </Dropdown>
        </div>
      )}
    </div>
  );
}

export default Participant;
