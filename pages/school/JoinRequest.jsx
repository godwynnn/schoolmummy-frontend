import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useDashboardContext } from "../../contexts/business/school//DashboardContext";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";

export default function JoinRequest() {
  const [request, setRequest] = useState("");
  const { isLoading, setIsLoading } = useLoadingContext();
  const { setSchoolProfiles } = useSchoolProfilesContext();
  const { reload } = useDashboardContext();
  const navigate = useNavigate();
  const params = useParams();
  const requestId = params.id;

  useEffect(() => {
    setIsLoading(() => true);

    GET({ url: `/join-request`, params: { id: requestId } })
      .then((response) => {
        if (response.status == "success") {
          setRequest(() => response.request);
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

  const submitJoinRequestAction = (action) => {
    setIsLoading(() => true);

    POST({
      url: "/academy/join-request",
      body: { action: action, id: request.id },
    })
      .then((response) => {
        setIsLoading(() => false);

        if (response["status"] == "success") {
          toastMessage(
            "success",
            `Request ${
              action == "accept" ? "accepted" : "rejected"
            }  successfully`
          );
          setSchools(() => response.profiles);
          reload();
          navigate("/dashboard");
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
      <main className="grid min-h-full place-items-center bg-white px-6 py-24 sm:py-32 lg:px-8">
        <div className="text-center">
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
            Join Request
          </h1>

          {request ? (
            <>
              <p className="mt-6 text-lg text-pretty sm:text-xl/8">
                {request.first_name} {request.last_name} requested to join{" "}
                <strong>{request.school?.name}</strong>
              </p>

              {!request.is_accepted && !request.is_rejected ? (
                <div className="mt-10 flex items-center justify-center gap-x-6">
                  <Button
                    text={"Accept"}
                    href="#"
                    onClick={() => submitJoinRequestAction("accept")}
                    className=""
                  />

                  <Button
                    onClick={() => submitJoinRequestAction("reject")}
                    text={"Reject"}
                    href="#"
                    className="hover:text-white"
                  />
                </div>
              ) : request.is_rejected ? (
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
      </main>
    </>
  );
}
