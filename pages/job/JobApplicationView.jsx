import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useUserContext } from "../../contexts/UserContext";
import { UseJobsContext } from "../../contexts/job/JobsContext";
import { ENDPOINT } from "../../utils/env";
import PDFURLViewer from "../../components/PDFURLViewer";
import {
  CancelOutlined,
  CheckOutlined,
  DownloadOutlined,
  MoreVertOutlined,
  DateRangeOutlined,
  HomeOutlined,
  MoneyRounded,
  PersonOutline,
  WorkOutline,
} from "@mui/icons-material";
import { IconButton, Menu, MenuItem } from "@mui/material";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { UseApplicationsContext } from "../../contexts/job/ApplicationsContext";
import formatCurrency from "../../utils/formatCurrency";

function JobApplicationView() {
  const { confirmStatus, setConfirmStatus } = useConfirmContext();
  const { setIsLoading } = useLoadingContext();
  const { applications, jobs } = UseApplicationsContext();
  const [application, setApplication] = useState(null);
  const [job, setJob] = useState(null);
  const param = useParams();
  const jobId = param.jid;
  const applicationId = param.aid;

  document.title = `Application - ${application?.teacher.user.first_name} ${application?.teacher.user.first_name} - SchoolMummy`;
  useEffect(() => {
    if (jobs) {
      setJob(() => jobs.filter((job, _) => job.id == jobId)[0]);
    }
  }, [jobs]);

  useEffect(() => {
    if (applications) {
      setApplication(
        () =>
          applications.filter(
            (application, _) => application?.id == applicationId
          )[0]
      );
    }
  }, [applications]);

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className="">
      {job != null && application != null ? (
        <>
          <div className="flex flex-col flex-1 w-full md:p-3 p-2">
            <div className="flex flex-row flex-wrap gap-1 justify-between">
              <div className="flex-col gap-1 flex">
                <p className="font-semibold  text-gray-900 leading-none md:text-lg text-md">
                  {job.title}
                </p>
                <p className=" text-gray-400 leading-none text-sm">
                  {job.location}
                </p>
               
              </div>

              <div className="">
                {application.is_accepted ? (
                  <p className="text-xs px-2 py-1 rounded-md bg-green-100 text-green-600">
                    Accepted
                  </p>
                ) : (
                  application.is_rejected && (
                    <p className="text-xs px-2 py-1 rounded-md bg-red-100 text-red-600">
                      Rejected
                    </p>
                  )
                )}
              </div>
            </div>
             <div className="flex flex-row flex-wrap gap-1 mt-5">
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
                    <PersonOutline
                      fontSize={"small"}
                      className="text-gray-600"
                    />{" "}
                    {job.gender}
                  </p>
                  <p className="text-gray-500  leading-none flex flex-row items-center">
                    <HomeOutlined
                      fontSize={"small"}
                      className="text-gray-600"
                    />{" "}
                    {job.mode}
                  </p>
                  <p className="text-gray-500  leading-none flex flex-row items-center">
                    <WorkOutline fontSize={"small"} className="text-gray-600" />{" "}
                    {job.type}
                  </p>
                  <p className="text-gray-500  leading-none flex flex-row items-center">
                    <MoneyRounded
                      fontSize={"small"}
                      className="text-gray-600"
                    />{" "}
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
            <div className="mt-3 md:px-3 px-2 ">
              <div className="flex-1 flex-col flex gap-1 mt-5">
                <p className="font-semibold  text-gray-900 leading-none md:text-xl text-lg">
                  Application for {job.title}
                </p>
                <p className=" text-gray-400 leading-none text-sm">
                  {job.location}
                </p>
              </div>
              <div className="mt-10">
                <p className="font-semibold">Cover Letter</p>
                <p
                  className="text-sm p-5 bg-gray-100 rounded-xl"
                  style={{ whiteSpace: "pre-wrap" }}
                >
                  {application.cover_letter}
                </p>
              </div>
              <div className="mt-5 border-t border-neutral-300 ">
                <p className="font-semibold mt-5">CV</p>
                <div className="flex mt-5 w-full">
                  {application.teacher.cv ? (
                    <div className="w-full">
                      <div className="relative w-full border-neutral-300">
                        <div className=" bg-gray-100 rounded-xl p-2">
                          <div className="relative h-[200px] overflow-y-auto w-full p-5">
                            <PDFURLViewer
                              pdfUrl={`${ENDPOINT + application.teacher.cv}`}
                            />
                          </div>
                        </div>
                        <div className="mt-5">
                          <a
                            href={`${ENDPOINT + application.teacher.cv}`}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-5 py-2 bg-teal-400 hover:bg-teal-500 cursor-pointer rounded-full text-sm text-white font-semibold"
                          >
                            <DownloadOutlined />{" "}
                            {application.teacher.cv
                              .split("/")
                              .at(-1)
                              .slice(0, 20) + ".pdf"}
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-center">No Resume uploaded</p>
                  )}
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

export default JobApplicationView;
