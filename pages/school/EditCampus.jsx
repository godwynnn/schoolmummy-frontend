import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import AddEditCampusForm from "./components/AddEditCampusForm";

function EditCampus() {
  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();
  const { setSnackBarContext } = useSnackBarContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;

  const [EditCampusForm, setEditCampusForm] = useState(null);

  useEffect(() => {
    if (campus) {
      setEditCampusForm((current) => ({
        name: campus?.name,
        country: campus?.country,
        campus_id: campus.id,
        school_country: campus?.school_country,
        school_id: schoolId,
      }));
    }
  }, [campus]);

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        (_) =>
          schoolProfiles.find((profile) => profile?.school?.id == schoolId)
            ?.school
      );
    }
  }, [school, schoolProfiles]);

  useEffect(() => {
    if (school) {
      setCampus(
        (_) => school.campuses?.filter((campus) => campus.id == campusId)[0]
      );
    }
  }, [school, schoolProfiles, campus]);


  const navigate = useNavigate();
  const { isLoading, setIsLoading } = useLoadingContext();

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
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Campus edited",
          }));
          setSchoolProfiles((current) => response.profiles);
          navigate(`/schools/campus/${schoolId}/${campusId}`);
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
    <section className="md:p-5 p-2">
      {/* <div className="">
        <p className="text-xl font-semibold">Edit Campus</p>
      </div> */}
      <div className="mt-10">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 w-full rounded-2xl flex-col flex items-center flex-1"
            style={{
              maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              Edit Campus
            </p>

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
        </div>
      </div>
    </section>
  );
}

export default EditCampus;
