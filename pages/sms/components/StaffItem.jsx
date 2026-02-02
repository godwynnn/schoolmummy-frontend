import { Button, Dropdown, DropdownItem } from "flowbite-react";
import { MoreVertical, UserRoundPen } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate, useOutletContext } from "react-router-dom";
import { useConfirmContext } from "../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { submitRequest } from "../../../utils/submitRequest";
import EditStaffForm from "./EditStaffForm";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

export default function StaffItem({ staff }) {
  const { school, getSchool } = useOutletContext();
  const { setConfirmStatus } = useConfirmContext();
  const { setModalStatus } = useModalContext();

  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();
  const makeRevokeAdmin = (action) => {
    submitRequest({
      url: "/academy/staff/make-revoke-admin",
      method: "POST",
      data: {
        action: action,
        staff_id: staff.user.id,
        school_id: school.id,
      },
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          toast.success(
            `${
              action == "make" ? "Staff made admin" : "Admin previlege revoked"
            }`,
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
    <div className="w-full text-sm hover:bg-gray-50 pr-3 block border-b border-b-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center cursor-pointer flex-1  py-2 p-3">
          <div className="shrink-0">
            {staff.avatar ? (
              <img
                className="w-10 h-10 rounded-full"
                src={ENDPOINT + staff.avatar}
                alt={staff?.user.first_name}
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-green-200 items-center justify-center flex">
                {staff?.user?.first_name[0]}
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0 ms-4">
            <p className="font-medium text-gray-900 ">
              {staff.user.first_name} {staff.user.last_name}{" "}
            </p>
            <p className="text-sm"> {staff.role}</p>
          </div>
        </div>

        <Dropdown
          label={
            <Button
              outline
              className="cursor-pointer border-0 hover:bg-gray-200 hover:text-black h-8 w-8 rounded-full p-0"
            >
              <MoreVertical size={20} className="text-gray-500" />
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
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <EditStaffForm
                      staff={staff}
                      getSchool={getSchool}
                      school={school}
                    />
                  ),
                  title: "Edit Staff",
                }))
              }
            >
              <UserRoundPen size={20} />
              <span>Edit</span>
            </DropdownItem>
          </div>
        </Dropdown>
      </div>{" "}
    </div>
  );
}
