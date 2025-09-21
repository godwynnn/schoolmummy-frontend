import { AddOutlined } from "@mui/icons-material";
import React from "react";
import { submitRequest } from "../../../utils/submitRequest";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import toastMessage from "../../../utils/toast";
import { useModalContext } from "../../../contexts/ModalContext";

function TeacherAddClassCard({ classroom, cls, profile, setClassroom }) {
  const { setIsLoading } = useLoadingContext();
  const { setSnackBarContext } = useSnackBarContext();
  const { setModalStatus } = useModalContext();

  const submitAddClass = () => {
    submitRequest({
      url: "/classroom/add-class",
      method: "PUT",
      data: {
        classroom_id: classroom.id,
        class_id: cls.class.id,
        school_id: profile.school.id,
        campus_id: cls.campus.id,
      },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          setModalStatus(() => ({
            isOpen: false,
            content: "",
          }));
          setSnackBarContext(() => ({
            isOpen: true,
            message: `${
              response.count
                ? response.count + ` student${response.count == 1 ? "" : "s"} added`
                : "No student was added"
            }`,
          }));
          setClassroom(response.classroom);
        }
      },
      onError: (err) => {
        toastMessage(
          "error",
          err?.error || "An error occured. Try again later"
        );
      },
    });
  };

  return (
    <div className="py-2 px-5 hover:bg-gray-100 flex justify-between items-center rounded-xl flex-wrap">
      <div>
        <p>
          {cls.class.section.name} {cls.class.index}
        </p>
        <p className="text-xs text-gray-600 text-ellipsis truncate w-[95%]">
          {cls.campus.name} - {profile.school.name}
        </p>
      </div>
      <div>
        <span className="flex items-center justify-center h-10 w-10 hover:bg-teal-100 cursor-pointer rounded-full">
          <AddOutlined className="text-teal-500" onClick={submitAddClass} />
        </span>
      </div>
    </div>
  );
}

export default TeacherAddClassCard;
