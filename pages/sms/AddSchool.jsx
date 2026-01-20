import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import AddEditSchoolForm from "./components/AddEditSchoolForm";

function AddSchool({ setSchools }) {
  const { setModalStatus } = useModalContext();
  const navigate = useNavigate();
  const [addSchoolForm, setAddSchoolForm] = useState({
    name: "",
  });

  const { setIsLoading } = useLoadingContext();

  const submitAddSchoolForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/schools",
      data: addSchoolForm,
      method: "POST",
      asJson: false,
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toast.success("School added");
          setSchools(response.profiles);
          setModalStatus(false);
          navigate(`/sms/schools/${response.school.id}`);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      },
      onError: (error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      },
    });
  };

  return (
    <div className="mt-4 p-3">
      <AddEditSchoolForm
        onSubmit={submitAddSchoolForm}
        schoolForm={addSchoolForm}
        setSchoolForm={setAddSchoolForm}
      />
    </div>
  );
}

export default AddSchool;
