import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import AddEditCampusForm from "./components/AddEditCampusForm";

function EditCampus({ school, getSchool, campus }) {
  const { setModalStatus } = useModalContext();
  const [EditCampusForm, setEditCampusForm] = useState(null);

  useEffect(() => {
    if (campus) {
      setEditCampusForm((current) => ({
        name: campus?.name,
        country: campus?.country,
        campus_id: campus.id,
        school_country: campus?.school_country,
        school_id: school.id,
      }));
    }
  }, [campus]);


  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();

  const submitEditCampusForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();
    PUT({
      url: "/academy/campuses",
      body: EditCampusForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          // toastMessage("success", "Campus edited successfully");
          toast.success("Campus edited");
          getSchool();
          setModalStatus(false);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  document.title = "Edit Campus - SchoolMummy";
  return (
    <div className="">
      <div className="mt-4 p-3 w-full">
        {campus && EditCampusForm != null ? (
          <AddEditCampusForm
            school={school}
            campusForm={EditCampusForm}
            setCampusForm={setEditCampusForm}
            onSubmit={submitEditCampusForm}
          />
        ) : (
          <CircularProgress />
        )}
      </div>
    </div>
  );
}

export default EditCampus;
