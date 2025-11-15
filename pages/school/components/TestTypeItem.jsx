import { IconButton } from "@mui/material";
import { MinusCircle } from "lucide-react";
import { useSchoolProfilesContext } from "../../../contexts/business/school//SchoolProfilesContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

export default function TestTypeItem({ school, test }) {
  const { setSnackBarContext } = useSnackBarContext();
  const { setIsLoading } = useLoadingContext();
  const { setSchoolProfiles } = useSchoolProfilesContext();

  const submitRemoveTest= () => {
    submitRequest({
      url: "/academy/school-test-types",
      method: "DELETE",
      data: { school_id: school.id, test_type_id: test.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Test removed",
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
      key={test.id}
      className="flex justify-between items-center bg-white shadow p-4 rounded-lg"
    >
      <span className="text-lg font-medium">{test.name}</span>
      <IconButton aria-label="delete" color="error" onClick={submitRemoveTest}>
        <MinusCircle />
      </IconButton>
    </div>
  );
}

