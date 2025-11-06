
import { Briefcase, Coins, Home, MapPin, User } from "lucide-react";
import { Link } from "react-router-dom";
import formatCurrency from "../../../utils/formatCurrency";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function JobCard({ job }) {
  return (
    <div className="border-t border-gray-200 w-full text-sm">
      <div className="flex flex-col flex-1 w-full">
        <Link
          className="hover:bg-gray-100 md:p-3 p-2 flex flex-row gap-2 flex-wrap items-start"
          to={`/job/detail/${job.id}`}
        >
          <div className="flex-1 flex-col flex gap-1">
            <div className="flex-col">
              <p className="font-medium  text-gray-900">
                {job.title}
              </p>
              <p className=" text-gray-600 text-xs flex items-center gap-1">
               <MapPin size={11} /> {job.location}
              </p>
            </div>

            <div className="flex flex-row flex-wrap gap-1 leading-none items-center">
              {job.subjects.slice(0, 3).map((subject) => (
                <span className="text-[10px] text-white rounded-md bg-teal-400 p-1 leading-none flex items-center">
                  {subject}
                </span>
              ))}

              {job.subjects.length ? (
                <span className="text-[10px]">
                  {" "}
                  {job.subjects.length - 3 > 0 &&
                    `+${job.subjects.length - 3}`}{" "}
                </span>
              ) : (
                ""
              )}
            </div>
            <div className="flex md:flex-row flex-wrap gap-2 mt-2 capitalize text-xs">
              <p className="text-gray-500  leading-none flex flex-row items-center gap-1">
                <User size={11} className="text-gray-600" />{" "}
                {job.gender}
              </p>
              <p className="text-gray-500  leading-none flex flex-row items-center gap-1">
                <Home size={11} className="text-gray-600" />{" "}
                {job.mode}
              </p>
              <p className="text-gray-500  leading-none flex flex-row items-center gap-1">
                <Briefcase size={11} className="text-gray-600" />{" "}
                {job.type}
              </p>
              <p className="text-gray-500  leading-none flex flex-row items-center gap-1">
                <Coins size={11} className="text-gray-600" />{" "}
                {formatCurrency(job.salary, "NGN")}
              </p>
              {/* <p className="text-gray-500  leading-none flex flex-row items-center gap-1">
                <Calendar
                  size={11}
                  className="text-gray-600"
                />{" "}
                {new Date(job.date_time_added).toLocaleDateString()}
              </p> */}
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default JobCard;
