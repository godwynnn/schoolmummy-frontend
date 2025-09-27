import React, { useEffect, useState } from "react";
import Button from "../Button";
import { AddOutlined } from "@mui/icons-material";
import LinkButton from "../LinkButton";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";
import JobCard from "../job/JobCard";
import CircularLoading from "../CircularLoading";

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
