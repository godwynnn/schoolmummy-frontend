import {
  DateRangeOutlined,
  HomeOutlined,
  MoneyRounded,
  PersonOutline,
  WorkOutline,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import formatCurrency from "../../utils/formatCurrency";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";

function JobDetails() {
  const [job, setJob] = useState(null);
  const param = useParams();
  useEffect(() => {
    GET({ url: "/job/user/detail", params: { job_id: param.id } })
      .then((response) => {
        if (response.status == "success") {
          setJob(() => response.job);
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);
  return (
    <div className="md:p-5 p-2">
      {job != null ? (
        <>
          <div className="">
            <p className="text-2xl font-semibold">Job Details</p>
          </div>
          <div className="mt-10">
            <div className="flex-1 flex-col flex gap-1">
              <div className="flex-col md:flex-row flex flex-wrap md:gap-2 md:items-center md:text-lg">
                <p className="font-semibold text-xl  text-gray-900 leading-none">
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
                <div>
                  <p className="font-semibold">Job Description</p>
                  <p className="text-sm" style={{ whiteSpace: "pre-wrap" }}>
                    {job.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default JobDetails;
