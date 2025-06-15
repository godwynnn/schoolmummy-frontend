import React, { useState } from "react";
import JobCard from "./JobCard";
import SearchInput from "../SearchInput";
import ApplicationCard from "./ApplicationCard";
import TeacherApplicationCard from "./TeacherApplicationCard";

function Applications({ applications, jobs }) {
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
        <TeacherApplicationCard application={applications.filter((application,_)=>job.id == application.job)[0]} job={job} key={job.id} />
      ))}
    </div>
    </>
  );
}

export default Applications;
