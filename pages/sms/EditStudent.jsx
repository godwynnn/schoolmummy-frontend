import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { submitRequest } from "../../utils/submitRequest";
import { AddEditStudentForm } from "./components/AddEditStudentForm";

function EditStudent({ studentProfile, school, getSchool }) {
  const { setModalStatus } = useModalContext();

  const [EditStudentForm, setEditStudentForm] = useState({});
  useEffect(() => {
    if (studentProfile) {
      setEditStudentForm((_) => ({
        first_name: studentProfile.user?.first_name,
        last_name: studentProfile.user?.last_name,
        school_class: studentProfile?.class_profile?.school_class?.id,
        date_of_birth: studentProfile.user?.date_of_birth,
        guardian_phone_number: studentProfile.guardian_phone_number || "",
        relationship_with_guardian:
          studentProfile.relationship_with_guardian || "",
        guardian_email: studentProfile.guardian_email || "",
        guardian_full_name: studentProfile.guardian_full_name || "",
        // mode: studentProfile.student?.mode,
        gender: studentProfile.user?.gender,
        campus: studentProfile.campus.id,
        department_id: studentProfile.department.id,
        user: studentProfile.user?.id,
        student_id: studentProfile.user.id,
        school_id: school.id,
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
          toast.success("Profile edited");
          getSchool();
          setModalStatus(false);
        } else if (response.error) {
          toast.error(response["error"]);
        }
      },
      onError: (response) => {
        toast.error(response.error);
      },
    });
  };

  return (
    <div className="flex items-center flex-col">
      <div className="mt-4 p-3 w-full">
        {studentProfile != null ? (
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
  );
}

export default EditStudent;
