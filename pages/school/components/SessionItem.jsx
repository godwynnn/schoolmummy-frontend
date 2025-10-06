import { RemoveOutlined } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSchoolProfilesContext } from "../../../contexts/school/SchoolProfilesContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

function SessionItem({ school, school_session }) {
  const { setSnackBarContext } = useSnackBarContext();
  const { setIsLoading } = useLoadingContext();
  const { setSchoolProfiles } = useSchoolProfilesContext();

  const submitRemoveSession = () => {
    submitRequest({
      url: "/academy/remove-school-session",
      method: "PUT",
      data: { school_id: school.id, session_id: school_session.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Session removed",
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
      key={school_session.id}
      className="flex justify-between items-center bg-white shadow p-4 rounded-lg"
    >
      <span className="text-lg font-medium">{school_session.name}</span>
      <IconButton aria-label="delete" color="error" onClick={submitRemoveSession}>
        <RemoveOutlined />
      </IconButton>
    </div>
  );
}

export default SessionItem;
