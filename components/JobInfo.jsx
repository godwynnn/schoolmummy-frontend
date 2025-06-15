import { CheckOutlined } from "@mui/icons-material";
import React from "react";
import LinkButton from "./LinkButton";
import formatCurrency from "../utils/formatCurrency";
import JobParameters from "./JobParameters";

function JobInfo({ job, jobApplication }) {
  return (
    <div className="p-3">
      <div className="">
        <p className="text-2xl font-semibold">Job Details</p>
      </div>
      <div className="mt-10">
        <div className="flex-1 flex-row flex-wrap flex gap-1">
          <div className="flex-1 flex-col flex gap-1">
            <p className="font-semibold  text-gray-900 leading-none md:text-xl text-lg">
              {job.title}
            </p>
            {job.school && job.campus && (
              <p className="leading-none">
                {job.campus.name}, {job.school.name}
              </p>
            )}
            <p className=" text-gray-400 leading-none text-sm">
              {job.location}
            </p>
            <div className="flex flex-row flex-wrap gap-2 leading-none">
              {job.subjects.slice(0, 3).map((subject) => (
                <span className="text-xs leading-none text-white rounded-md bg-teal-400 p-1 leading-none flex items-center">
                  {subject}
                </span>
              ))}

              {job.subjects.length ? (
                <span>
                  {" "}
                  {job.subjects.length - 3 > 0 &&
                    `+${job.subjects.length - 3}`}{" "}
                </span>
              ) : (
                ""
              )}
            </div>
          </div>
          <div>
            {jobApplication ? (
              <p className="text-green-600 text-xs font-semibold flex flex-row items-center">
                <CheckOutlined fontSize="small" /> Applied
              </p>
            ) : (
              <LinkButton to={`/job/apply/${job.id}`} text={"Apply"} />
            )}
          </div>
        </div>

        {<JobParameters job={job} />}
      </div>
    </div>
  );
}

export default JobInfo;
