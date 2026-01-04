import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import { submitRequest } from "../../../utils/submitRequest";
import JobCard from "./JobCard";

function MyJobs() {
  const [jobs, setJobs] = useState(null);

  useEffect(() => {
    submitRequest({
      url: "/job/jobs",
      method: "GET",
      onSuccess: (response) => {
        if (response.status == "success") {
          setJobs(() => response.jobs);
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      },
      onError: (error) => {
        toastMessage("error", error);
      },
    });
  }, []);

  return (
    <div>
      <div className="md:p-3 p-2">
        <p className="text-sm text-gray-600">My Jobs</p>

      {jobs != null ? (
        jobs?.length > 0 ? (
          <div>
            <div className="flex justify-end p-2">
              <Button
                to={"/job/create"}
                text={"Create Job"}
                Icon={Plus}
                // icon={<AddOutlined fontSize="small" />}
              />
            </div>
            {jobs.map((job) => (
              <JobCard job={job} key={job.id} />
            ))}
          </div>
        ) : (
          <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
            <p>No jobs added.</p>
            <div className="mt-4 flex items-center justify-center">
              <Button
                to={"/job/create"}
                text={"Create Job"}
                // icon={<AddOutlined fontSize="small" />}
              />
            </div>
          </div>
        )
      ) : (
        <CircularLoading />
      )}
      </div>
    </div>
  );
}

export default MyJobs;
