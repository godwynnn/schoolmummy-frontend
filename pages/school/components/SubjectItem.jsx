import { RemoveOutlined } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { useSchoolProfilesContext } from "../../../contexts/business/school//SchoolProfilesContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

export function SubjectItem({ school, school_subject }) {
  const { setSnackBarContext } = useSnackBarContext();
  const { setIsLoading } = useLoadingContext();
  const { setSchoolProfiles } = useSchoolProfilesContext();

  const submitRemoveSubject = () => {
    submitRequest({
      url: "/academy/remove-school-subject",
      method: "PUT",
      data: { school_id: school.id, subject_id: school_subject.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Subject removed",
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
      key={school_subject.id}
      className="flex justify-between items-center border-gray-200 border bg-gray-100 px-4 py-1 rounded-lg"
    >
      <span className="text-md text-gray-800 font-medium">{school_subject.name}</span>
      <IconButton aria-label="delete" color="error" size="small" onClick={submitRemoveSubject}>
        <RemoveOutlined />
      </IconButton>
    </div>
  );
}

export default SubjectItem;
