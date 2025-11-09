import { MapPin } from "lucide-react";
import InlineItem from "../../../components/InlineItem";
import JobParameters from "./JobParameters";

function JobInfo({ job }) {
  return (
    <div className="flex-1 flex-row flex-wrap flex gap-1">
      <div className="">
        <div className="flex-1 flex-row flex-wrap flex gap-1">
          <div className="flex-1 flex-col flex gap-1">
            <p className="font-medium  text-gray-900 leading-none">
              {job.title}
            </p>
            {job.school && job.campus && (
              <p className="leading-none">
                {job.campus.name}, {job.school.name}
              </p>
            )}
            <p className=" text-gray-600 text-xs flex items-center gap-1">
              <MapPin size={11} /> {job.location}
            </p>
            <div className="flex flex-row flex-wrap gap-2 leading-none items-center">
              {job.subjects.slice(0, 3).map((subject) => (
                <InlineItem item={subject.name} key={subject.id} />
              ))}

              {job.subjects.length ? (
                <span  className="text-[10px]">
                  {" "}
                  {job.subjects.length - 3 > 0 &&
                    `+${job.subjects.length - 3}`}{" "}
                </span>
              ) : (
                ""
              )}
            </div>
          </div>
        </div>
        <JobParameters job={job} />
      </div>
    </div>
  );
}

export default JobInfo;
