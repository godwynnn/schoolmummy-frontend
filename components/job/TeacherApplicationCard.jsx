import { UserIcon } from "@heroicons/react/20/solid";
import { BriefcaseIcon } from "@heroicons/react/24/outline";
import {
  DateRangeOutlined,
  HomeOutlined,
  MoneyRounded,
  PersonOutline,
  WorkOutline,
} from "@mui/icons-material";
import React from "react";
import { Link } from "react-router-dom";
import formatCurrency from "../../utils/formatCurrency";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function TeacherApplicationCard({ application, job }) {
  return (
    <div className="border-t border-gray-200 w-full text-sm">
      <div className="flex flex-col flex-1 w-full">
        <Link
          className="hover:bg-gray-100 block md:p-3 p-2 flex flex-row gap-2 flex-wrap items-start"
          to={`/job/application/view/${job.id}/${application.id}`}
        >
          <div className="flex-1 flex-col flex gap-1">
            <div className="flex-col">
              <p className="font-semibold  text-gray-900 leading-none md:text-lg text-md">
                {job.title}
              </p>
              <p className=" text-gray-400 leading-none text-sm">
                {job.location}
              </p>
            </div>

            <div className="flex flex-row flex-wrap gap-1 leading-none">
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
            <div className="flex md:flex-row flex-wrap gap-2 mt-2 capitalize text-xs">
              <p className="text-gray-500  leading-none flex flex-row items-center">
                <PersonOutline fontSize={"small"} className="text-gray-600" />{" "}
                {job.gender}
              </p>
              <p className="text-gray-500  leading-none flex flex-row items-center">
                <HomeOutlined fontSize={"small"} className="text-gray-600" />{" "}
                {job.mode}
              </p>
              <p className="text-gray-500  leading-none flex flex-row items-center">
                <WorkOutline fontSize={"small"} className="text-gray-600" />{" "}
                {job.type}
              </p>
              <p className="text-gray-500  leading-none flex flex-row items-center">
                <MoneyRounded fontSize={"small"} className="text-gray-600" />{" "}
                {formatCurrency(job.salary, "NGN")}
              </p>
              <p className="text-gray-500  leading-none flex flex-row items-center">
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

export default TeacherApplicationCard;
