import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { submitRequest } from "../../utils/submitRequest";
import AddEditSchoolForm from "./components/AddEditSchoolForm";

function EditSchool({ school, getSchool }) {
  const [editSchoolForm, setEditSchoolForm] = useState(null);
  const { setModalStatus } = useModalContext();

  useEffect(() => {
    if (school) {
      setEditSchoolForm((current) => ({
        // ...current,
        name: school?.name,
        location: school?.location,
        motto: school?.motto,
        country: school?.country,
        school_id: school?.id,
      }));
    }
  }, [school]);

  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();

  const { setSnackBarContext } = useSnackBarContext();
  const submitEditSchoolForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/schools",
      data: editSchoolForm,
      method: "PUT",
      asJson: false,
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          toast.success("School edited");
          getSchool();
          setModalStatus(false);
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      },
      onError: (res) => {
        toast.error(res.error);
      },
    });
  };

  return (
    <section className="">


            <div className="mt-4 p-3 w-full">
              {school && editSchoolForm != null ? (
                <AddEditSchoolForm
                  onSubmit={submitEditSchoolForm}
                  school={school}
                  schoolForm={editSchoolForm}
                  setSchoolForm={setEditSchoolForm}
                />
              ) : (
                <p className="text-center">
                  <CircularProgress />
                </p>
              )}
            </div>
       
    </section>
  );
}

export default EditSchool;
