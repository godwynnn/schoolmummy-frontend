import { Button, Dropdown, DropdownItem } from "flowbite-react";
import {
  Book,
  Calculator,
  Delete,
  MoreVertical,
  UserPlus2,
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useConfirmContext } from "../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { submitRequest } from "../../../utils/submitRequest";
import InviteParticipants from "./InviteParticipants";

export default function TeacherClassDropdown({ classroom, setClassroom }) {
  const { setConfirmStatus } = useConfirmContext();
  const { setModalStatus } = useModalContext();
  const [teacherSchools, setTeacherSchools] = useState(null);
  const { setIsLoading } = useLoadingContext();
  const navigate = useNavigate();

  useEffect(() => {
    submitRequest({
      url: "/academy/teacher-school-profile",
      method: "GET",
      setIsLoading,
      onSuccess: (response) => {
        setTeacherSchools(() => response.profiles);
      },
      onError: (err) => {
        toast.error(err?.error || "Failed to get teacher profiles");
      },
    });
  }, []);

  const submitDeleteClassroom = () => {
    submitRequest({
      url: "/classroom/classrooms",
      method: "DELETE",
      data: { classroom_id: classroom.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          toast.success("Classroom deleted");
          navigate("/teacherworkspace/classrooms");
        }
      },
      onError: (err) => {
        toast.error(err?.error || "An error occured. Try again later");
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
            <MoreVertical size={20} className="text-gray-500" />
          </Button>
        }
        arrowIcon={false}
        inline
        className="w-52 right-0"
      >
        <div className="border-b border-gray-200">
          <p className="text-gray-600 text-xs font-medium mb-1 p-2">Manage</p>
          <DropdownItem
            className="flex items-center gap-2"
            onClick={() =>
              navigate(
                `/teacherworkspace/classrooms/${classroom.id}/manage/lessons`,
              )
            }
          >
            <Book size={15} />
            <span>Lessons</span>
          </DropdownItem>

          <DropdownItem
            className="flex items-center gap-2"
            onClick={() =>
              navigate(
                `/teacherworkspace/classrooms/${classroom.id}/manage/tests`,
              )
            }
          >
            <Calculator size={15} />
            <span>Tests</span>
          </DropdownItem>
        </div>
        <DropdownItem
          className="flex items-center gap-2"
          onClick={() =>
            setModalStatus(() => ({
              isOpen: true,
              content: (
                <InviteParticipants
                  classroom={classroom}
                  teacherSchools={teacherSchools}
                  setClassroom={setClassroom}
                />
              ),
              title: "Invite Participants",
            }))
          }
        >
          <UserPlus2 size={15} />
          <span>Invite</span>
        </DropdownItem>
        <DropdownItem
          className="flex items-center gap-2 text-red-600"
          onClick={() =>
            setConfirmStatus(() => ({
              onAccept: submitDeleteClassroom,
              isOpen: true,
              title: "Are you sure you want to delete this classroom?",
              message: (
                <p>
                  This classroom will be permanently deleted. This action cannot
                  be undone.
                </p>
              ),
              status: "danger",
            }))
          }
        >
          <Delete size={15} />
          <span>Delete</span>
        </DropdownItem>
      </Dropdown>
    </div>
  );
}
