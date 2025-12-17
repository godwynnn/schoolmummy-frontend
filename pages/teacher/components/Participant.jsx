import { Button, Dropdown, DropdownItem } from "flowbite-react";
import { MoreVertical, UserX } from "lucide-react";
import { Link } from "react-router-dom";
import CustomBadge from "../../../components/CustomBadge";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { useUserContext } from "../../../contexts/UserContext";
import { ENDPOINT } from "../../../utils/env";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

function Participant({ participant, profile, isAdmin, isTeacher, showMenu, classProfile, schoolProfile }) {
  const { setSnackBarContext } = useSnackBarContext();
  const { setIsLoading } = useLoadingContext();
  const { user } = useUserContext();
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
          err?.error || "An error occurred. Try again later"
        );
      },
    });
  };

  return (
    <div className="p-2 hover:bg-gray-100 flex justify-between items-center transition-colors duration-150 rounded-md">
      {/* PARTICIPANT INFO */}
      <Link
        className="flex-1"
        to={isTeacher ? false : `/teacher-workspace/school/${schoolProfile.id}/class/${classProfile.id}/student/profile/${profile.user.id}`}
      >
        <div className="flex flex-row items-center gap-3">
          <div className="relative">
            {(profile?.user || participant)?.avatar ? (
              <img
                className="w-9 h-9 rounded-full object-cover"
                src={ENDPOINT + (profile?.user || participant)?.avatar}
                alt={(profile?.user || participant)?.first_name?.[0]}
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center">
                <span className="text-sm font-medium text-teal-800">
                  {(profile?.user || participant)?.first_name?.[0]}
                </span>
              </div>
            )}
          </div>

          <div>
            <p className="font-medium text-sm text-gray-800 truncate">
              {(profile?.user || participant)?.first_name}{" "}
              {(profile?.user || participant)?.last_name}{" "}
          
              {(profile?.user || participant)?.id == user.id ? (
                <CustomBadge text="You" />
              ): (isAdmin || isTeacher) && <CustomBadge text="Teacher" />}
            </p>

            {profile?.department && (
              <p className="text-gray-500 text-xs truncate">
                {profile.department.name}
              </p>
            )}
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
