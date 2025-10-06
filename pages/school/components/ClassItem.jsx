import { RemoveOutlined } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSchoolProfilesContext } from "../../../contexts/school/SchoolProfilesContext";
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
  return (
    <div
      key={school_class.id}
      className="flex justify-between items-center bg-white shadow p-4 rounded-lg"
    >
      <span className="text-lg font-medium">{school_class.name}</span>
      <IconButton aria-label="delete" color="error" onClick={submitRemoveClass}>
        <RemoveOutlined />
      </IconButton>
    </div>
  );
}

export default ClassItem;
