import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import { AddEditStudentForm } from "./components/AddEditStudentForm";

function AddStudent() {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;

  const [AddStudentForm, setAddStudentForm] = useState({
    first_name: "",
    last_name: "",
    // current_class: "",
    // mode: "",
    school:schoolId,
    gender: "",
    avatar: "",
    campus_id: campusId,
  });

  useEffect(() => {
    if (schoolProfiles) {
      setSchool((_) =>
        schoolProfiles.find((profile) => profile?.id == schoolId)
      );
    }
  }, [school, schoolProfiles]);

  useEffect(() => {
    if (school) {
      setCampus(
        (_) => school.campuses?.filter((campus) => campus.id == campusId)[0]
      );
      setAddStudentForm((current) => ({
        ...current,
        campus: campus?.id,
      }));
    }
  }, [school, schoolProfiles, campus, campusId]);

  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);

  const { setIsLoading } = useLoadingContext();

  const { setSnackBarContext } = useSnackBarContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(AddStudentForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [AddStudentForm]);

  const submitAddStudentForm = async (e) => {
    setIsLoading(() => true);
    e.preventDefault();
    submitRequest({
      url: "/academy/students",
      data: AddStudentForm,
      method: "POST",
      asJson: false,
      setIsLoading,
      onSuccess: (response) => { 
        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Student added",
          }));
          setSchoolProfiles((current) => response.profiles);
          navigate(`/business/school/${school?.id}/student/profile/${response.student_school_profile.id}`);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      },
      onError: (response) => {
        toastMessage("error", response.error);
        setIsLoading(() => false);
      },
    });
  };

  document.title = `Add Student - SchoolMummy`;
  return campus || school ? (
    // <PageUpgradeWrapper
    //   element={
    <section className="md:p-5 p-2">
      <div className="mt-5">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 w-full rounded-2xl flex-col flex items-center flex-1"
            style={{
              maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              Add Student
            </p>

            <div className="mt-4 p-3 w-full">
              <AddEditStudentForm
                school={school}
                campus={campus}
                form={AddStudentForm}
                setForm={setAddStudentForm}
                onSubmit={submitAddStudentForm}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  ) : (
    //   }
    //   text={'Upgrade now to add more students'}
    //   plans={[{ name: "free", limit: 100 },{ name: "basic", limit: -1 },{ name: "premium", limit: -1 }]}
    //   used={campus.students.length}
    //   plan={plan}
    // />
    <CircularLoading />
  );
}

export default AddStudent;
