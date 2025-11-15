import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import PageUpgradeWrapper from "../../components/PageUpgradeWrapper";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { usePlanContext } from "../../contexts/PlanContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { useUserContext } from "../../contexts/UserContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import AddEditSchoolForm from "./components/AddEditSchoolForm";

function AddSchool() {
  const { user } = useUserContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const navigate = useNavigate();

  const [addSchoolForm, setAddSchoolForm] = useState({
    name: "",
    // category: "",
    // motto: "",
    // academic_cycles_per_year: "",
    // academic_cycle_type: "",
    // session_span: "",
    // delivery_mode: "",
  });

  const { setIsLoading } = useLoadingContext();
  const { setSnackBarContext } = useSnackBarContext();

  const submitAddSchoolForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/schools",
      data: addSchoolForm,
      method: "POST",
      asJson:false,
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);

        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "School added",
          }));
          setSchoolProfiles((_) => response.profiles);
          navigate(`/business/school/setup/${response.school.id}`);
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

  const { plan } = usePlanContext();
  return schoolProfiles != null ? (
    <PageUpgradeWrapper
      element={
        <section className="md:p-5 p-2">
          <div className="mt-5">
            <div className="flex items-center flex-col">
              <div className="border-gray-300 border p-4 rounded-2xl md:w-lg">
                <div className="flex-col flex items-center">
                  <div className="w-[80%]">
                    <p className="text-center text-2xl font-semibold mt-5">
                      Add School
                    </p>

                    <p className="mt-1 text-center text-gray-500 text-sm">
                      Setup your school so that students, parents and teachers
                      can find it.
                    </p>
                  </div>
                </div>

                <div className="mt-4 p-3">
                  <AddEditSchoolForm
                    onSubmit={submitAddSchoolForm}
                    schoolForm={addSchoolForm}
                    setSchoolForm={setAddSchoolForm}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      }
      text={"Upgrade now to add more schools"}
      plan={plan}
      plans={[
        { name: "free", limit: 1 },
        { name: "basic", limit: 1 },
        { name: "premium", limit: -1 },
      ]}
      used={
        schoolProfiles?.filter((profile) => profile.user.id == user.id)
          ?.length
      }
    />
  ) : (
    <CircularLoading />
  );
}

export default AddSchool;
