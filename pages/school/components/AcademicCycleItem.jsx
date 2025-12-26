import { DeleteOutline } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import toast from "react-hot-toast";
import CustomBadge from "../../../components/CustomBadge";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

export default function AcademicCycleItem({ school, getSchool, cycle }) {
  const { setSnackBarContext } = useSnackBarContext();
  const { setIsLoading } = useLoadingContext();

  const submitRemoveCycle = () => {
    submitRequest({
      url: "/academy/cycle",
      method: "DELETE",
      data: { school_id: school.id, cycle_id: cycle.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
         toast.success("Cycle removed");
          getSchool();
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
      key={cycle.id}
      className="flex justify-between items-center bg-white shadow p-4 rounded-lg"
    >
      <div className="flex items-center gap-2">

      <span className="text-lg font-medium">{cycle.name}</span> {cycle.is_current && <CustomBadge text={'current'} />} 
      </div>
      <IconButton aria-label="delete" color="error" onClick={submitRemoveCycle}>
        <DeleteOutline fontSize="small" />
      </IconButton>
    </div>
  );
}