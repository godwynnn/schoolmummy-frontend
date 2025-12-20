import { Button, Dropdown, DropdownItem } from "flowbite-react";
import { ArrowDown10, ArrowUp10, MoreVertical, User2 } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useConfirmContext } from "../../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { submitRequest } from "../../../../utils/submitRequest";

export default function StudentClassDropdown({ studentProfile, setStudentProfiles }) {
  const navigate = useNavigate();
  const { setConfirmStatus } = useConfirmContext();
  const {setIsLoading} = useLoadingContext()

  const promoteDemoteStudent = (action) => {
    submitRequest({
      url: "/teacher/school/class/student/promote-demote",
      method: "POST",
      data: {
        action:action,
        student_id: studentProfile.user.id,
        school_id: studentProfile.school.id,
      },
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          toast.success(`Student ${action}ed`);
          setStudentProfiles((prev) => prev.filter((sps)=>sps.id != studentProfile.id));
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
          {/* <p className="text-gray-600 text-xs font-medium mb-1 p-2">Manage</p> */}
          <DropdownItem
            className="flex items-center gap-2"
            onClick={() =>
              navigate(`student/profile/${studentProfile.user.id}`)
            }
          >
            <User2 size={15} />
            <span>Profile</span>
          </DropdownItem>
          <DropdownItem
            className="flex items-center gap-2"
            onClick={() =>
              setConfirmStatus(() => ({
                onAccept: ()=>promoteDemoteStudent('promote'),
                isOpen: true,
                title: "Are you sure you want to promote this student?",
                message: <p>This student will be promoted to the next class</p>,
                status: "success",
              }))
            }
          >
            <ArrowUp10 size={15} />
            <span>Promote</span>
          </DropdownItem>
          <DropdownItem
            className="flex items-center gap-2"
            onClick={() =>
              setConfirmStatus(() => ({
                onAccept:()=> promoteDemoteStudent('demote'),
                isOpen: true,
                title: "Are you sure you want to promote this student?",
                message: <p>This student will be demoted to the previous class</p>,
                status: "success",
              }))
            }
          >
            <ArrowDown10 size={15} />
            <span>Demote</span>
          </DropdownItem>
        </div>
      </Dropdown>
    </div>
  );
}
