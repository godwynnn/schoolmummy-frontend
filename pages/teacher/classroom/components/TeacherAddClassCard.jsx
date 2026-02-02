import { Plus, Users } from "lucide-react";
import toast from "react-hot-toast";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useSchoolsContext } from "../../../contexts/sms/schools/schoolsContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

function TeacherAddClassCard({ classroom, cls, teacherSchool, setClassroom }) {
  const { setIsLoading } = useLoadingContext();
  const { setSnackBarContext } = useSnackBarContext();
  const { setModalStatus } = useModalContext();
  const { schools } = useSchoolsContext();

  const submitAddClass = () => {
    submitRequest({
      url: "/classroom/add-class",
      method: "PUT",
      data: {
        classroom_id: classroom.id,
        class_id: cls.school_class.id,
        school_id: cls.school,
        campus_id: cls.campus,
      },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          setModalStatus(() => ({
            isOpen: false,
            content: "",
          }));
          toast.success(
            `${
              response.count
                ? response.count +
                  ` student${response.count == 1 ? "" : "s"} added`
                : "No student was added"
            }`,
          );
          setClassroom(response.classroom);
        }
      },
      onError: (err) => {
        toastMessage(
          "error",
          err?.error || "An error occured. Try again later",
        );
      },
    });
  };
  return (
    <div className="py-2 px-5 hover:bg-gray-100 flex justify-between items-center rounded-xl flex-wrap">
      <div>
        <p className="">{cls.school_class?.name}</p>
        <p className="text-xs text-gray-600 text-ellipsis ">
          {
            schools
              ?.find((sp) => sp.id == cls.school)
              .campuses?.find((c) => c.id == cls.campus)?.name
          }{" "}
          - {schools?.find((sp) => sp.id == cls.school).name}
        </p>
      </div>
      <div className="flex justify-between items-center gap-2">
        <div className="flex justify-between items-center">
          <Users className="text-teal-500 h-4" /> {cls.students.length}
        </div>
        <span className="flex items-center justify-center h-10 w-10 hover:bg-teal-100 cursor-pointer rounded-full">
          {cls.students.length ? (
            <Plus className="text-teal-500" onClick={submitAddClass} />
          ) : (
            <Plus
              className="text-gray-300"
              onClick={() => toast.error("No students in this class")}
            />
          )}
        </span>
      </div>
    </div>
  );
}

export default TeacherAddClassCard;
