import { IconButton } from "@mui/material";
import { Trash } from "lucide-react";
import { useSchoolProfilesContext } from "../../../contexts/business/school//SchoolProfilesContext";
import { useConfirmContext } from "../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

function ClassItem({ school, school_class }) {
  const { setSnackBarContext } = useSnackBarContext();
  const { setIsLoading } = useLoadingContext();
  const { setSchoolProfiles } = useSchoolProfilesContext();

  const submitRemoveClass = () => {
    submitRequest({
      url: "/academy/remove-school-class",
      method: "PUT",
      data: { school_id: school.id, class_id: school_class.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Class removed",
          }));
          setSchoolProfiles(response.profiles);
        }
      },
      onError: (err) => {
        toastMessage(
          "error",
          err?.error || "An error occured. Try again later"
        );
      },
    });
  };

  const { setConfirmStatus } = useConfirmContext();

  return (
    <div
      key={school_class.id}
      className="flex justify-between items-center bg-white shadow p-4 rounded-lg"
    >
      <span className="text-lg font-medium">{school_class.name}</span>
      <IconButton
        aria-label="delete"
        color="error"
        onClick={() =>
          setConfirmStatus(() => ({
            onAccept: submitRemoveClass,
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

export default ClassItem;
