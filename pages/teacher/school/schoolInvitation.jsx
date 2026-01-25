import { Check, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import NotFound from "../../../components/NotFound";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import { useSchoolsContext } from "../../../contexts/sms/schools/schoolsContext";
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
    if (!invitationId || invitation != null) return;
    submitRequest({
      url: "/teacher/school/invite",
      method: "GET",
      params: { invite_id: invitationId },
      setIsLoading,
      onSuccess: (response) => {
        setInvitation(response.invitation);
      },
      onError: (res) => {
        setInvitation(false);
      },
    });
  }, [invitationId]);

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
          } successfully`,
        );
        setSchools(response.profiles);

        if (response.is_accepted) {
          navigate(`/teacherworkspace/schools/${invitation.school.id}`);
        } else {
          navigate(`/`);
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
    <div className="p-2">
      <div>
        <span className="font-semibold">Invitation</span>
      </div>

      <div className="mt-10 bg-gray-100 p-4 md:max-w-3xl rounded-lg">
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-gray-900">
          School Invitation
        </h1>

        {invitation != null ? (
          invitation ? (
            <>
              <p className="mt-2">
                Hi <strong>{user.first_name}</strong>, you have been invited to
                join{" "}
                <strong className="text-teal-600">
                  {invitation.school?.name}
                </strong>
              </p>

              {!invitation.is_accepted && !invitation.is_rejected ? (
                <div className="mt-10 flex gap-x-6">
                  <Button
                    text="Accept"
                    Icon={Check}
                    onClick={() => submitSchoolInvitationAction("accept")}
                  />
                  <Button
                    text="Reject"
                    variant="outline"
                    Icon={X}
                    onClick={() => submitSchoolInvitationAction("reject")}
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
