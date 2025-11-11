import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import { AddEditStudentForm } from "./components/AddEditStudentForm";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function EditStudent() {
  const params = useParams();
  const [campus, setCampus] = useState(false);
  const [studentProfile, setStudentProfle] = useState(null);
  const studentId = params.stid;
  const schoolId = params.scid;
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const { setSnackBarContext } = useSnackBarContext();

  useEffect(() => {
    if (school && studentId) {
      setStudentProfle((_) =>
        school.students.find(
          (studentProfile) => studentProfile.user.id == studentId
        )
      );
    }
  }, [school, studentId]);

  useEffect(() => {
    if (schoolProfiles) {
      setSchool((_) =>
        schoolProfiles.find((profile) => profile?.id == schoolId)
      );
    }
  }, [schoolProfiles, studentId]);

  useEffect(() => {
    if (school && studentProfile) {
      setCampus((_) =>
        school.campuses.find((campus) => campus.id == studentProfile.campus)
      );
    }
  }, [school, studentProfile]);

  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();

  const [EditStudentForm, setEditStudentForm] = useState({});

  useEffect(() => {
    if (studentProfile) {
      setEditStudentForm((_) => ({
        first_name: studentProfile.user?.first_name,
        last_name: studentProfile.user?.last_name,
        current_class: studentProfile.current_class?.id,
        // mode: studentProfile.student?.mode,
        gender: studentProfile.user?.gender,
        campus: studentProfile.campus,
        department: studentProfile.department,
        user: studentProfile.user?.id,
        student_id: studentId,
        school_id: schoolId,
      }));
    }
  }, [studentProfile]);

  const navigate = useNavigate();

  const { setIsLoading } = useLoadingContext();

  const submitEditStudentForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();

    submitRequest({
      url: "/academy/students",
      data: EditStudentForm,
      asJson: false,
      method: "PUT",
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Profile edited",
          }));
          setSchoolProfiles((current) => response.profiles);
          navigate(
            `/schools/${studentProfile.school}/student/profile/${studentProfile.id}`
          );
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      },
      onError: (error) => {
        toastMessage("error", error.error);
        setIsLoading(() => false);
      },
    });
  };

  return (
    <section className="p-2">
      {/* <div className="md:p-2 p-2">
        <p className="text-2xl font-semibold">
          <span className="font-semibold">Edit Student Profile </span>
        </p>
      </div> */}
      <div className="mt-20">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 w-full rounded-2xl flex-col flex items-center flex-1"
            style={{
              maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              Edit Student Profile
            </p>

            <div className="mt-4 p-3 w-full">
              {studentProfile ? (
                <AddEditStudentForm
                  school={school}
                  // campus={campus}
                  student={studentProfile}
                  form={EditStudentForm}
                  setForm={setEditStudentForm}
                  onSubmit={submitEditStudentForm}
                />
              ) : (
                <CircularLoading />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EditStudent;
