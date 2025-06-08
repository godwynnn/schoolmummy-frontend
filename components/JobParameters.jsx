import React from "react";
import { CheckOutlined, DateRangeOutlined, HomeOutlined, MoneyRounded, PersonOutline, WorkOutline } from '@mui/icons-material'
import formatCurrency from "../utils/formatCurrency";
function JobParameters({job}) {
  return (
    <div>
      <div className="flex flex-col md:flex-row flex-wrap gap-2 mt-2 capitalize text-xs">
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
          <DateRangeOutlined fontSize={"small"} className="text-gray-600" />{" "}
          {new Date(job.date_time_added).toLocaleDateString()}
        </p>
      </div>
      <div className="mt-5">
        <p className="font-semibold">Job Description</p>
        <p className="text-sm" style={{ whiteSpace: "pre-wrap" }}>
          {job.description}
        </p>
      </div>
      <div className="mt-5">
        <p className="font-semibold">Job Requirements</p>
        <p className="text-sm" style={{ whiteSpace: "pre-wrap" }}>
          {job.requirements}
        </p>
      </div>
    </div>
  );
}

export default JobParameters;
