import { Button, Dropdown, DropdownItem } from "flowbite-react";
import { MoreVertical, UserCheck2 } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useConfirmContext } from "../../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { submitRequest } from "../../../../utils/submitRequest";

export default function WaitingStudentClassDropdown({
  studentProfile,
  setStudentProfiles,
}) {
  const navigate = useNavigate();
  const { setConfirmStatus } = useConfirmContext();
  const { setIsLoading } = useLoadingContext();

  const acceptStudent = (action) => {
    submitRequest({
      url: "/teacher/school/class/student/accept",
      method: "POST",
      data: {
        action: action,
        student_id: studentProfile.user.id,
        school_id: studentProfile.school.id,
      },
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          toast.success(`Student ${action}ed`);
          setStudentProfiles((prev) =>
            prev.filter((sps) => sps.id != studentProfile.id)
          );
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
    <div className="flex items-center gap-2">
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
          <DropdownItem
            className="flex items-center gap-2"
            onClick={() =>
              setConfirmStatus(() => ({
                onAccept: () => acceptStudent("accept"),
                isOpen: true,
                title: "Are you sure you want to accept this student?",
                message: <p>This student will become a member of your class</p>,
                status: "success",
              }))
            }
          >
            <UserCheck2 size={15} />
            <span>Accept</span>
          </DropdownItem>
        </div>
      </Dropdown>
    </div>
  );
}
