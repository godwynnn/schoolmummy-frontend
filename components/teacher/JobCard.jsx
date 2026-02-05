import {
  DateRangeOutlined,
  HomeOutlined,
  MoneyRounded,
  PersonOutline,
  WorkOutline,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import formatCurrency from "../../utils/formatCurrency";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function JobCard({ job }) {
  return (
    <div className="border-t border-gray-200 w-full text-sm">
      <div className="flex flex-col flex-1 w-full">
        <Link
          className="hover:bg-gray-100 block md:p-5 p-2 flex flex-row gap-2 flex-wrap items-start"
          to={`/job/detail/${job.id}`}
        >
          <div className="flex-1 flex-col flex gap-1">
            <div className="flex-col md:flex-row flex flex-wrap md:gap-2 md:items-center md:text-lg">
              <p className="font-semibold  text-gray-900 leading-none">
                {job.title}
              </p>
            </div>

            <div className="flex flex-row flex-wrap gap-2 leading-none">
              {job.subjects.slice(0, 3).map((subject) => (
                <span className="text-xs leading-none text-white rounded-full bg-sky-400 px-2 py-1 leading-none flex items-center">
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
            <div className="flex flex-col md:flex-row flex-wrap gap-2 mt-2">
              <p className="text-gray-500  leading-none">
                <PersonOutline fontSize={"small"} className="text-gray-600" />{" "}
                {job.gender}
              </p>
              <p className="text-gray-500  leading-none">
                <HomeOutlined fontSize={"small"} className="text-gray-600" />{" "}
                {job.mode}
              </p>
              <p className="text-gray-500  leading-none">
                <WorkOutline fontSize={"small"} className="text-gray-600" />{" "}
                {job.type}
              </p>
              <p className="text-gray-500  leading-none">
                <MoneyRounded fontSize={"small"} className="text-gray-600" />{" "}
                {formatCurrency(job.salary, "NGN")}
              </p>
              <p className="text-gray-500  leading-none">
                <DateRangeOutlined
                  fontSize={"small"}
                  className="text-gray-600"
                />{" "}
                {new Date(job.date_time_added).toLocaleDateString()}
              </p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default JobCard;
