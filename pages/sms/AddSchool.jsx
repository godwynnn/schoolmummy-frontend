import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import PageUpgradeWrapper from "../../components/PageUpgradeWrapper";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { usePlanContext } from "../../contexts/PlanContext";
import { useSchoolsContext } from "../../contexts/sms/schools/schoolsContext";
import { useUserContext } from "../../contexts/UserContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import AddEditSchoolForm from "./components/AddEditSchoolForm";

function AddSchool({setSchools}) {
  const { user } = useUserContext();
  const { schools } = useSchoolsContext();
  const { setModalStatus } = useModalContext();
  const navigate = useNavigate()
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
          toast.success("School added")
          setSchools(response.profiles);
          setModalStatus(false);
          navigate(`/sms/schools/${response.school.id}`)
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

  document.title = "Add School - SchoolMummy";

  const { plan } = usePlanContext();
  return schools != null ? (
    <PageUpgradeWrapper
      element={
        <div className="">
          <p className="mt-1 text-center text-gray-500 text-sm">
            Setup your school so that students, parents and teachers can find
            it.
          </p>

          <div className="mt-4 p-3">
            <AddEditSchoolForm
              onSubmit={submitAddSchoolForm}
              schoolForm={addSchoolForm}
              setSchoolForm={setAddSchoolForm}
            />
          </div>
        </div>
      }
      text={"Upgrade now to add more schools"}
      plan={plan}
      limits={[
        { plan: "free", limit: 1 },
        { plan: "studentlite", limit: 1 },
        { plan: "family", limit: 1 },
        { plan: "businessgo", limit: 1 },
        { plan: "businessplus", limit: 1 },
        { plan: "premium", limit: 1 },
      ]}
      used={schools?.filter((profile) => profile.user.id == user.id)?.length}
    />
  ) : (
    <CircularLoading />
  );
}

export default AddSchool;
