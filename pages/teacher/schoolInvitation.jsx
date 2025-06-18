import { useEffect, useState } from "react";
import { GET, POST } from "../../utils/request";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import toastMessage from "../../utils/toast";
import { useUserContext } from "../../contexts/UserContext";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";

export default function SchoolInvitation() {
  const [invitation, setInvitation] = useState("");
  const { user } = useUserContext();
  const { isLoading, setIsLoading } = useLoadingContext();
  const navigate = useNavigate();
  const params = useParams();
  const invitationId = params.iid;
  const { setTeacherProfiles } = useTeacherProfilesContext();
  document.title = 'Invitation - SchoolMummy'
  useEffect(() => {
    setIsLoading(() => true);

    GET({ url: `/teacher/invite`, params: { invite_id: invitationId } })
      .then((response) => {
        if (response.status == "success") {
          setInvitation(() => response.invitation);
        } else if (response["error"]) {
          toastMessage("error", response["error"]);
        }
        setIsLoading(() => false);
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  }, []);

  const submitSchoolInvitationAction = (action) => {
    setIsLoading(() => true);

    POST({
      url: "/teacher/invite",
      body: { action: action, invite_id: invitation.id },
    })
      .then((response) => {
        setIsLoading(() => false);

        if (response["status"] == "success") {
          toastMessage(
            "success",
            `Invitation ${
              action == "accept" ? "accepted" : "rejected"
            }  successfully`
          );
          setTeacherProfiles(() => response.profiles)
          if(response.is_accepted) navigate(`/sms/teacher/school/${invitation.school.id}`)
          else  navigate(`/sms/teacher/dashboard`)
        } else if (response["error"]) {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  return (
    <>
      <div className="md:p-5 p-3">
        <div className="">
          <span className="text-2xl font-semibold">Invitation</span>
        </div>
        <div className="mt-10 text-center">
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
          School Invitation
        </h1>
          {invitation ? (
            <>
              <p className="mt-6 text-lg text-pretty sm:text-xl/8">
                Hi {user.first_name}, you have bee invited to join{" "}
                <strong>{invitation.school?.name}</strong>
              </p>

              {!invitation.is_accepted && !invitation.is_rejected ? (
                <div className="mt-10 flex items-center justify-center gap-x-6">
                  <Button
                    text={"Accept"}
                    href="#"
                    onClick={() => submitSchoolInvitationAction("accept")}
                    className=""
                  />

                  <Button
                    onClick={() => submitSchoolInvitationAction("reject")}
                    text={"Reject"}
                    href="#"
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
            <CircularLoading />
          )}
        </div>
      </div>
    </>
  );
}
