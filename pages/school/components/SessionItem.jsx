import { DeleteOutline } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import CustomBadge from "../../../components/CustomBadge";
import { useSchoolProfilesContext } from "../../../contexts/business/school//SchoolProfilesContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

function SessionItem({ school, session }) {
  const { setSnackBarContext } = useSnackBarContext();
  const { setIsLoading } = useLoadingContext();
  const { setSchoolProfiles } = useSchoolProfilesContext();

  const submitRemoveSession = () => {
    submitRequest({
      url: "/academy/session",
      method: "DELETE",
      data: { school_id: school.id, session_id: session.id },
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
      key={session.id}
      className="flex justify-between items-center bg-white shadow p-4 rounded-lg"
    >
      <div className="flex items-center gap-2">

      <span className="text-lg font-medium">{session.name}</span> {session.is_current && <CustomBadge text={'current'} />} 
      </div>
      <IconButton aria-label="delete" color="error" onClick={submitRemoveSession}>
        <DeleteOutline fontSize="small" />
      </IconButton>
    </div>
  );
}

export default SessionItem;
