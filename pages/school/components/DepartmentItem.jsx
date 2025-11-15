import { IconButton } from "@mui/material";
import { Trash } from "lucide-react";
import toast from "react-hot-toast";
import { useConfirmContext } from "../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSchoolProfilesContext } from "../../../contexts/business/school//SchoolProfilesContext";
import { submitRequest } from "../../../utils/submitRequest";

export default function DepartmentItem({ school, department }) {
  const { setIsLoading } = useLoadingContext();
  const { setSchoolProfiles } = useSchoolProfilesContext();

  const submitRemoveDepartment = () => {
    submitRequest({
      url: "/academy/department",
      method: "DELETE",
      data: { school_id: school.id, department_id: department.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          toast.success("Department removed");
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
      key={department.id}
      className="flex justify-between items-center bg-white shadow p-4 rounded-lg"
    >
      <div>
        <p className="font-medium">{department.name}</p>
        <p className="text-xs text-gray-600">{department.faculty.name}</p>
      </div>
      <IconButton
        aria-label="delete"
        color="error"
        onClick={() =>
          setConfirmStatus(() => ({
            onAccept: submitRemoveDepartment,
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
