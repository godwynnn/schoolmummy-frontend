import { Check, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import NotFound from "../../../components/NotFound";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import { useSchoolsContext } from "../../../contexts/sms/schools/schoolsContext";
import { submitRequest } from "../../../utils/submitRequest";

export default function SchoolInvitation() {
  const [invitation, setInvitation] = useState(null);
  const { user } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  const { getSchools } = useSchoolsContext();
  const navigate = useNavigate();
  const { iid: invitationId } = useParams();

  document.title = "Invitation - SchoolMummy";

  /**
   * Fetch invitation
   */
  useEffect(() => {
    if (!invitationId || invitation !== null) return;

    submitRequest({
      url: "/staffs/invite",
      method: "GET",
      params: { invite_id: invitationId },
      setIsLoading,
      onSuccess: (res) => setInvitation(res.invitation),
      onError: () => setInvitation(false),
    });
  }, [invitationId, invitation]);

  /**
   * Derived helpers
   */
  const roles = invitation?.roles || [];

  const hasTeacherRole = useMemo(
    () => roles.some((r) => r.code.toLowerCase() === "teacher"),
    [roles],
  );

  /**
   * Accept / reject
   */
  const submitSchoolInvitationAction = (action) => {
    submitRequest({
      url: "/staffs/invite",
      method: "POST",
      data: { action, invite_id: invitation.id },
      setIsLoading,
      onSuccess: (res) => {
        toast.success(
          `Invitation ${action === "accept" ? "accepted" : "rejected"} successfully`,
        );

        if (res.is_accepted) {
          getSchools();
          navigate(
            hasTeacherRole
              ? `/teacherworkspace/schools/${invitation.school.id}`
              : `/`,
          );
        }
      },
      onError: (res) =>
        toast.error(res?.error || "An error occurred. Try again later"),
    });
  };

  return (
    <div className="p-2">
      <span className="font-semibold">Invitation</span>

      <div className="flex justify-center w-full">
        <div className="mt-10 bg-gray-100 p-4 w-full md:w-3xl rounded-lg flex flex-col items-center">
          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            School Invitation
          </h1>

          {invitation !== null ? (
            invitation ? (
              <>
                <p className="mt-2 text-center">
                  Hi <span className="font-medium">{user.first_name}</span>, you
                  have been invited to join{" "}
                  <span className="font-medium">{invitation.school?.name}</span>{" "}
                  for the following roles
                </p>

                {/* Roles */}

                <div className="mt-3 flex flex-wrap gap-2">
                  {roles.map((role) => (
                    <span
                      key={role}
                      className="px-2 py-1 text-xs rounded-lg bg-blue-50 text-blue-90 capitalize"
                    >
                      {role.code}
                    </span>
                  ))}
                </div>

                {/* Actions */}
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
                  <span className="mt-6 px-2 py-1 text-xs rounded-lg bg-red-50 text-red-900">
                    Rejected
                  </span>
                ) : (
                  <span className="mt-6 px-2 py-1 text-xs rounded-lg bg-green-50 text-green-900">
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
    </div>
  );
}
