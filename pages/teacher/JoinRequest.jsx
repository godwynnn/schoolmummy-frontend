import { useEffect, useState } from "react";
import { GET, POST } from "../../utils/request";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import toastMessage from "../../utils/toast";
import { UseSchoolsContext } from "../../contexts/admin/SchoolsContext";

export default function JoinRequest() {
  const [request, setRequest] = useState("");
  const { isLoading, setIsLoading } = useLoadingContext();
  const {setSchools} = UseSchoolsContext()
  const navigate = useNavigate();
  const params = useParams();
  const requestId = params.id;

  useEffect(() => {
    setIsLoading(() => true);

    GET({ url: `/admin/join-request`, params: { id: requestId } })
      .then((response) => {
        console.log(response.request);
        setIsLoading(() => false);
        setRequest(() => response.request);
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  }, []);

    const submitJoinRequestAction = (action) => {
      setIsLoading(() => true);
  
      POST({
        url: "/admin/join-request",
        body: {action:action,id:request.id},
      })
        .then((response) => {
          setIsLoading(() => false);
         
          if (response["status"] == "success") {
            toastMessage("success", `Request ${action == 'accept'?'accepted':'rejected'}  successfully`);
            setSchools(()=>response.schools)
            navigate("/admin/dashboard");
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

          {
            request ?
            <>
          <p className="mt-6 text-lg text-pretty sm:text-xl/8">
            {request.first_name} {request.last_name} is requesting to join{" "}
            <strong>{request.school?.name}</strong> 
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button text={"Accept"} href="#" onClick={()=>submitJoinRequestAction('accept')} className="" />

            <Button
            onClick={()=>submitJoinRequestAction('reject')} 
              text={"Reject"}
              href="#"
              className="hover:text-white"
           
            />
          </div>
            </>
            :
            <CircularLoading />
          }
        </div>
      </main>
    </>
  );
}
