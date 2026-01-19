import { useState } from "react";
import toast from "react-hot-toast";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { usePlanContext } from "../../contexts/PlanContext";
import { POST } from "../../utils/request";
import AddEditCampusForm from "./components/AddEditCampusForm";

function AddCampus({ school, getSchool }) {
  const [addCampusForm, setAddCampusForm] = useState({
    name: "",
    school: school.id,
    school_country: true,
    country: "same",
  });

  const { setModalStatus } = useModalContext();

  const { isLoading, setIsLoading } = useLoadingContext();

  const submitaddCampusForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();

    POST({
      url: "/academy/campuses",
      body: addCampusForm,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toast.success("Campus added");
          getSchool();
          setModalStatus(false);
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      })
      .catch((res) => {
        toast.error(res.error);
        setIsLoading(() => false);
      });
  };

  const { plan } = usePlanContext();
  return school ? (
    <div className="">
      <AddEditCampusForm
        campusForm={addCampusForm}
        setCampusForm={setAddCampusForm}
        onSubmit={submitaddCampusForm}
      />
    </div>
  ) : (
    <CircularLoading />
  );
}

export default AddCampus;
