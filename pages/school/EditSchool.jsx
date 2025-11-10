import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import AddEditSchoolForm from "./components/AddEditSchoolForm";

function EditSchool() {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const params = useParams();
  const schoolId = params.id;

  const [editSchoolForm, setEditSchoolForm] = useState(null);


  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        (_) =>
          schoolProfiles.find((school) => school.id == schoolId)
      );
    }
  }, [schoolId, schoolProfiles]);

  useEffect(() => {
    if (school) {
      setEditSchoolForm((current) => ({
        // ...current,
        name: school?.name,
        location: school?.location,
        academic_class_name:school.academic_class_name,
        session_span: school?.session_span,
        academic_cycles_per_year: school?.academic_cycles_per_year,
        academic_cycle_type: school?.academic_cycle_type,
        motto: school?.motto,
        country:school?.country,
        school_id: school?.id,
        category:school?.category,
        delivery_mode:school?.delivery_mode,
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
      asJson:false,
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);

        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "School edited",
          }));
          setSchoolProfiles((_) => response.profiles);
          navigate(`/schools/${schoolId}`);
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
    <section className="">
      {/* <div className="border-b border-b-gray-200 pb-3 mb-10 w-full">
        <p className="text-lg">Edit School</p>
      </div> */}
      <div className="mt-5">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 w-full rounded-2xl flex-col flex items-center flex-1"
            style={{
              maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              Edit School
            </p>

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
          </div>
        </div>
      </div>
    </section>
  );
}

export default EditSchool;
