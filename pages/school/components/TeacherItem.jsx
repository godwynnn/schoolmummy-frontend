import { Button, Dropdown, DropdownItem } from "flowbite-react";
import { MoreVertical, User2, UserStar } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate, useOutletContext } from "react-router-dom";
import CustomBadge from "../../../components/CustomBadge";
import { useConfirmContext } from "../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function TeacherItem({ teacher }) {
  const { school, getSchool } = useOutletContext();
  const { user } = useUserContext();
  const { setConfirmStatus } = useConfirmContext();
  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();
  const makeRevokeAdmin = (action) => {
    submitRequest({
      url: "/academy/teacher/make-revoke-admin",
      method: "POST",
      data: {
        action: action,
        teacher_id: teacher.user.id,
        school_id: school.id,
      },
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          toast.success(
            `${
              action == "make"
                ? "Teacher made admin"
                : "Admin previlege revoked"
            }`
          );
          getSchool();
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      },
      onError: (res) => {
        toast.error(res.error || "An error occured. Try again later");
      },
    });
  };
  return (
    <div className="w-full text-sm hover:bg-teal-50 pr-3 block rounded-lg">
      <div className="flex items-center justify-between">
        <div
          className="flex items-center cursor-pointer flex-1  py-2 p-3"
          onClick={() =>
            navigate(
              `/business/schools/${school.id}/teacher/profile/${teacher.user.id}`
            )
          }
        >
          <div className="shrink-0">
            {teacher.avatar ? (
              <img
                className="w-8 h-8 rounded-full"
                src={ENDPOINT + teacher.avatar}
                alt={teacher?.user.first_name}
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-green-200 items-center justify-center flex">
                {teacher?.user?.first_name[0]}
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0 ms-4 flex">
            <p className="text-sm font-medium text-gray-900 truncate ">
              {teacher.user.first_name} {teacher.user.last_name}{" "}
              {teacher.user.id == user.id && <CustomBadge text={"You"} />}
            </p>
          </div>
        </div>

        <Dropdown
          label={
            <Button
              outline
              className="cursor-pointer border-0 hover:bg-gray-100 hover:text-black h-8 w-8 rounded-full p-0"
            >
              <MoreVertical size={15} className="text-gray-500" />
            </Button>
          }
          arrowIcon={false}
          inline
          className="w-52 right-0"
        >
          <div className="border-b border-gray-200">
            {/* <p className="text-gray-600 text-xs font-medium mb-1 p-2">Manage</p> */}
            <DropdownItem
              className="flex items-center gap-2"
              onClick={() =>
                navigate(
                  `/business/schools/${school.id}/teacher/profile/${teacher.user.id}`
                )
              }
            >
              <User2 size={15} />
              <span>Profile</span>
            </DropdownItem>
            {teacher.user.id != school.user.id && (
              <DropdownItem
                className="flex items-center gap-2"
                onClick={() =>
                  setConfirmStatus(() => ({
                    onAccept: () =>
                      makeRevokeAdmin(teacher.is_admin ? "revoke" : "make"),
                    isOpen: true,
                    title:
                      "Are you sure you want to make this teacher an Admin?",
                    message: (
                      <p>
                        This teacher will be able to manage this school profile
                      </p>
                    ),
                    status: "success",
                  }))
                }
              >
                <UserStar size={15} />
                <span>
                  {teacher.is_admin ? "Remove as admin" : "Make school admin"}
                </span>
              </DropdownItem>
            )}
          </div>
        </Dropdown>
      </div>{" "}
    </div>
  );
}

export default TeacherItem;
