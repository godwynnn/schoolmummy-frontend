import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useUserContext } from "../../contexts/UserContext";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";
import ApplicantJobDetails from "./components/ApplicantJobDetails";
import OwnerJobDetails from "./components/OwnerJobDetails";

function JobDetails() {
  const [job, setJob] = useState(null);
  const { user } = useUserContext();
  const param = useParams();
  const [jobApplication, setJobApplication] = useState(null);
  const [jobApplications, setJobApplications] = useState(null);
  console.log(job)

  useEffect(() => {
    GET({ url: "/job/detail", params: { job_id: param.id } })
      .then((response) => {
        if (response.status == "success") {
          setJob(() => response?.job);
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);

  useEffect(() => {
    if (job) {
      if (user) {
        setJobApplication(
          () =>
            job.applications.filter(
              (application, _) => application?.user?.id == user?.id
            )[0]
        );
        setJobApplications(() => job.applications);
      }
    }
  }, [job, user]);

  return (
    <div className="">
      <div className="p-2">
        <p className="text-sm text-gray-600">Job Details</p>
      </div>
      {job != null ? (
        <>
          {job?.user?.id == user?.id ? (
            <OwnerJobDetails job={job} applications={jobApplications} />
          ) : (
            <ApplicantJobDetails job={job} jobApplication={jobApplication} />
          )}
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default JobDetails;
