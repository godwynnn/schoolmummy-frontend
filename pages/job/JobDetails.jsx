import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import JobInfo from "../../components/JobInfo";
import OwnerJobDetails from "../../components/OwnerJobDetails";
import { useUserContext } from "../../contexts/UserContext";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";

function JobDetails() {
  const [job, setJob] = useState(null);
  const { user } = useUserContext();
  const param = useParams();
  const [jobApplication, setJobApplication] = useState(null);
  const [jobApplications, setJobApplications] = useState(null);

  useEffect(() => {
    GET({ url: "/job/detail", params: { job_id: param.id } })
      .then((response) => {
        if (response.status == "success") {
          setJob(() => response.job);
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
              (application, _) => application.teacher?.user?.id == user?.id
            )[0]
        );
        setJobApplications(() => job.applications);
      }
    }
  }, [job, user]);

  return (
    <div className="">
      {job != null ? (
        <>
          {job.user.user == user?.user ? (
            <OwnerJobDetails job={job} applications={jobApplications} />
          ) : (
            <JobInfo job={job} jobApplication={jobApplication} />
          )}
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default JobDetails;
