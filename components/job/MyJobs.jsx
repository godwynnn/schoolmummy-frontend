import React, { useEffect, useState } from "react";
import Button from "../Button";
import { AddOutlined } from "@mui/icons-material";
import LinkButton from "../LinkButton";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";
import CircularLoading from "../CircularLoading";
import JobCard from "./JobCard";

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
      <div className="md:p-3 p-2">
        <p className="text-2xl font-semibold">
          <span className="font-semibold">My Jobs</span>
        </p>

        {jobs != null && !jobs?.length && (
          <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
            <p>No jobs added.</p>
            <div className="mt-4">
              <LinkButton
                to={"/job/admin/create"}
                text={"Create Job"}
                // icon={<AddOutlined fontSize="small" />}
              />
            </div>
          </div>
        )}
      </div>
      {jobs != null ? (
        jobs?.length > 0 && (
          <div>
            <div>
              <LinkButton
                to={"/job/admin/create"}
                text={"Create Job"}
                // icon={<AddOutlined fontSize="small" />}
              />
            </div>
            {jobs.map((job) => (
              <JobCard job={job} key={job.id} />
            ))}
          </div>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default MyJobs;
