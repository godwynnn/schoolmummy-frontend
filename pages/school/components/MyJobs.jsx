import { AddOutlined } from "@mui/icons-material";
import { useEffect, useState } from "react";
import CircularLoading from "../../../components/CircularLoading";
import JobCard from "../../../components/job/JobCard";
import LinkButton from "../../../components/LinkButton";
import { GET } from "../../../utils/request";
import toastMessage from "../../../utils/toast";

function MyJobs() {
  const [jobs, setJobs] = useState(null);

  useEffect(() => {
    GET({ url: "/job/admin" })
      .then((response) => {
        if (response.status == "success") {
          setJobs(() => response.jobs);
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);

  return (
    <div>
      <div className="md:p-5 p-3">
        <LinkButton
          to={"/job/school/create"}
          text={"Create Job"}
          icon={<AddOutlined fontSize="small" />}
        />
      </div>
      {jobs != null ? (
        jobs.map((job) => <JobCard job={job} key={job.id} />)
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default MyJobs;
