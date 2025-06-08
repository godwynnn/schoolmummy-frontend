import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { GET } from "../utils/request";
import { useEffect, useState } from "react";
import CircularLoading from "./CircularLoading";
import JobParameters from "./JobParameters";
import CustomTab from "./MUI/CustomTab";
import ApplicationCard from "./job/ApplicationCard";
import { Badge } from "@mui/material";

export default function OwnerJobDetails({ job, applications }) {
  // useEffect(() => {
  //   GET({ url: "/job/teachers" })
  //     .then((response) => {
  //       if (response.status == "success") {
  //         setTeachers(() => response.teachers);
  //       } else if (response.error) {
  //         toastMessage("error", response.error);
  //       }
  //     })
  //     .catch((error) => {
  //       toastMessage("error", error);
  //     });
  // }, []);

  const panelContents = [
    <>
      {job != null ? (
        <div className="p-3">
          <div className="flex-1 flex-row flex-wrap flex gap-1">
            <div className="flex-1 flex-col flex gap-1">
              <p className="font-semibold  text-gray-900 leading-none md:text-xl text-lg">
                {job.title}
              </p>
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
          </div>
          <JobParameters job={job} />
        </div>
      ) : (
        <CircularLoading />
      )}
    </>,
    applications?.map((application, i) => (
      <ApplicationCard application={application} key={i} />
    )),
  ];

  return (
    <CustomTab
      Tabs={[
        "Details",
        <div className="flex flex-row gap-2 items-center">
          <p>Applications</p>
          <p className="h-5 w-5 bg-blue-500 text-white items-center flex flex row justify-center rounded-full text-xs">{applications?.length}</p>
        </div>,
      ]}
      PanelContents={panelContents}
    />
  );
}
