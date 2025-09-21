import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";

export default function JoinClassroom({ classroom, setClassroom }) {
  const { user } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  const { setSnackBarContext } = useSnackBarContext();

  document.title = `Join ${classroom.name} - SchoolMummy`;

  // Accept/reject invitation
  const submitJoinClassroom = (action) => {
    submitRequest({
      url: "/classroom/join",
      method: "PUT",
      data: { classroom_id: classroom.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") setClassroom(response.classroom);
        setSnackBarContext(() => ({
          isOpen: true,
          message: "You joined successfully",
        }));
      },
      onError: (err) => {
        toastMessage("error", err?.error || "An error occured. Try again later");
      },
    });
  };

  return (
    <div className="md:p-5 p-3">
      <div className="text-center mt-20">
        <span className="text-2xl font-semibold">Join Classroom</span>
      </div>

      <div className="mt-5 text-center">
        {classroom ? (
          <>
            <p className="mt-6 text-lg sm:text-xl/8">
              Hi {user.first_name}, click on the link below to join{" "}
              <strong>{classroom?.name}</strong>
            </p>

            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button text="Join" onClick={() => submitJoinClassroom()} />
            </div>
          </>
        ) : (
          <CircularLoading />
        )}
      </div>
    </div>
  );
}
