import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import NotFound from "../../../components/NotFound";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import { useSchoolsContext } from "../../../contexts/business/schools/schoolsContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";

export default function SchoolInvitation() {
  const [invitation, setInvitation] = useState(null);
  const { user } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  const navigate = useNavigate();
  const params = useParams();
  const invitationId = params.iid;
  const { setSchools } = useSchoolsContext();

  document.title = "Invitation - SchoolMummy";

  // Fetch invitation details
  useEffect(() => {
    submitRequest({
      url: "/teacher/school/invite",
      method: "GET",
      params: { invite_id: invitationId },
      setIsLoading,
      onSuccess: (response) => {
        setInvitation(response.invitation);
      },
      onError: (res) => {
        toast.error(res?.error || "Failed to load invitation");
        setInvitation(false);
      },
    });
  }, [invitationId, setIsLoading]);

  // Accept/reject invitation
  const submitSchoolInvitationAction = (action) => {
    submitRequest({
      url: "/teacher/school/invite",
      method: "POST",
      data: { action, invite_id: invitation?.id },
      setIsLoading,
      onSuccess: (response) => {
        toastMessage(
          "success",
          `Invitation ${
            action === "accept" ? "accepted" : "rejected"
          } successfully`
        );
        setSchools(response.profiles);

        if (response.is_accepted) {
          navigate(`/teacher-workspace/school/${invitation.school.id}`);
        } else {
          navigate(`/`);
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
    <div className="md:p-5 p-3">
      <div>
        <span className="text-2xl font-semibold">Invitation</span>
      </div>

      <div className="mt-10 text-center">
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          School Invitation
        </h1>

        {invitation != null ? (
          invitation ? (
            <>
              <p className="mt-6 text-lg sm:text-xl/8">
                Hi {user.first_name}, you have been invited to join{" "}
                <strong>{invitation.school?.name}</strong>
              </p>

              {!invitation.is_accepted && !invitation.is_rejected ? (
                <div className="mt-10 flex items-center justify-center gap-x-6">
                  <Button
                    text="Accept"
                    onClick={() => submitSchoolInvitationAction("accept")}
                  />
                  <Button
                    text="Reject"
                    onClick={() => submitSchoolInvitationAction("reject")}
                    className="hover:text-white"
                  />
                </div>
              ) : invitation.is_rejected ? (
                <span className="px-2 py-1 text-xs rounded-lg bg-red-50 text-red-900">
                  Rejected
                </span>
              ) : (
                <span className="px-2 py-1 text-xs rounded-lg bg-green-50 text-green-900">
                  Accepted
                </span>
              )}
            </>
          ) : (
            <NotFound />
          )
        ) : (
          <CircularLoading />
        )}
      </div>
    </div>
  );
}
