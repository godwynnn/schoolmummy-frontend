import { IconButton } from "@mui/material";
import { Trash } from "lucide-react";
import toast from "react-hot-toast";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { submitRequest } from "../../../utils/submitRequest";

export default function TestTypeItem({ school,getSchool, test }) {
  const { setIsLoading } = useLoadingContext();

  const submitRemoveTest= () => {
    submitRequest({
      url: "/academy/school-test-types",
      method: "DELETE",
      data: { school_id: school.id, test_type_id: test.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
         toast.success("Test removed")
          getSchool();
        }
      },
      onError: (err) => {
        toast.error(err?.error || "An error occured. Try again later"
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
        <Trash size={20} />
      </IconButton>
    </div>
  );
}

