import { useState } from "react";
import SearchInput from "../../../components/SearchInput";
import JobCard from "./JobCard";

function Jobs({ jobs }) {
  const [filteredJobs, setFilteredJobs] = useState(
    jobs.map((job, _) => (job))
  );
  return (
    <>
      <div className="md:w-full w-full items-center flex flex-col">
        <div className="md:w-md w-full p-5">
          <SearchInput
            data={jobs.map((job, _) => (job))}
            setter={setFilteredJobs}
            attributes={["title", 'location', "subjects",]}
            placeholder={"Search job"}
          />
        </div>

      {filteredJobs.map((job) => (
        <JobCard job={job} key={job.id} />
      ))}
    </div>
    </>
  );
}

export default Jobs;
