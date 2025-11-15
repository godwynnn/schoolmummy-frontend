import { IconButton } from "@mui/material";
import { Trash } from "lucide-react";
import toast from "react-hot-toast";
import { useSchoolProfilesContext } from "../../../contexts/business/school//SchoolProfilesContext";
import { useConfirmContext } from "../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";

export default function FacultyItem({ school, faculty }) {
  const { setSnackBarContext } = useSnackBarContext();
  const { setIsLoading } = useLoadingContext();
  const { setSchoolProfiles } = useSchoolProfilesContext();

  const submitRemoveFaculty = () => {
    submitRequest({
      url: "/academy/faculty",
      method: "DELETE",
      data: { school_id: school.id, faculty_id: faculty.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          toast.success("Faculty removed");
          setSchoolProfiles(response.profiles);
        }
      },
      onError: (err) => {
        toast.error(err?.error || "An error occured. Try again later");
      },
    });
  };

  const { setConfirmStatus } = useConfirmContext();

  return (
    <div
      key={faculty.id}
      className="flex justify-between items-center bg-white shadow p-4 rounded-lg"
    >
      <span className="text-lg font-medium">{faculty.name}</span>
      <IconButton
        aria-label="delete"
        color="error"
        onClick={() =>
          setConfirmStatus(() => ({
            onAccept: submitRemoveFaculty,
            isOpen: true,
            title: "Are you sure you want to remove this class?",
            message: (
              <p>
                This class will be removed from <strong>{school.name}</strong>.
                This action cannot be undone.
              </p>
            ),
            status: "danger",
          }))
        }
      >
        <Trash size={15} />
      </IconButton>
    </div>
  );
}
