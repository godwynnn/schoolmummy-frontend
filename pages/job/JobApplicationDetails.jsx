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
} from "@mui/icons-material";
import { IconButton, Menu, MenuItem } from "@mui/material";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";

function JobApplicationDetails() {
  const { confirmStatus, setConfirmStatus } = useConfirmContext();
  const { setIsLoading } = useLoadingContext();

  const [job, setJob] = useState(null);
  const { user } = useUserContext();
  const { jobs } = UseJobsContext();
  const param = useParams();
  const jobId = param.jid;
  const applicationId = param.aid;
  const [application, setApplication] = useState(null);

  document.title = `Application - ${application?.teacher.user.first_name} ${application?.teacher.user.first_name} - SchoolMummy`;
  useEffect(() => {
    if (jobs) {
      setJob(() => jobs.filter((job, _) => job.id == jobId)[0]);
    }
  }, [jobs]);

  useEffect(() => {
    if (job) {
      setApplication(
        () =>
          job.applications.filter(
            (application, _) => application?.id == applicationId
          )[0]
      );
    }
  }, [job]);
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const applicationResponse = (action) => {
    setIsLoading(() => true);
    POST({
      url: "/job/admin-respond-job",
      body: {
        teacher_id: application.teacher.id,
        school_id: job.school.id,
        campus_id: job.campus.id,
        action: action,
        application_id: application.id,
        job_id: job.id,
      },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage(
            "success",
            `Application ${
              action == "accept" ? "accepted" : "rejected"
            } successfully`
          );

          setApplication(response.application);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };
  return (
    <div className="">
      {job != null && application != null ? (
        <>
          <div className="flex flex-col flex-1 w-full">
            <div className="flex flex-row justify-between">
              <Link
                className="hover:bg-gray-100 block flex flex-row gap-2  md:p-3 p-2 flex-wrap items-start flex-1"
                to={`/${application.teacher.user.username}`}
              >
                <div className="md:w-12 md:h-12 w-10 h-10">
                  {application.teacher.user.avatar ? (
                    <img
                      className="md:w-12 md:h-12 w-10 h-10 rounded-full"
                      src={ENDPOINT + application.teacher.user.avatar}
                      alt={application.teacher?.first_name}
                    />
                  ) : (
                    <div className="md:w-12 md:h-12 w-10 h-10 rounded-full bg-green-200 text-3xl items-center justify-center flex">
                      {application.teacher?.user.first_name[0]}
                    </div>
                  )}
                </div>
                <div className="flex-1 flex-col flex gap-1">
                  <div className="flex-col md:flex-row flex flex-wrap md:gap-2 md:items-center md:text-lg">
                    <p className="font-semibold  text-gray-900 leading-none">
                      {application.teacher.user.first_name}{" "}
                      {application.teacher.user.last_name}
                    </p>
                    <p className="text-gray-500  leading-none">
                      {application.teacher.user.username &&
                        "@" + application.teacher.user.username}
                    </p>
                  </div>

                  <div className="flex flex-row flex-wrap gap-1 leading-none">
                    {application.teacher.subjects.slice(0, 3).map((subject) => (
                      <span
                        key={subject}
                        className="text-xs leading-none text-white rounded-full bg-teal-400 px-2 py-1 leading-none flex items-center"
                      >
                        {subject}
                      </span>
                    ))}

                    {application.teacher.subjects.length ? (
                      <span>
                        {" "}
                        {application.teacher.subjects.length - 3 > 0 &&
                          `+${application.teacher.subjects.length - 3}`}{" "}
                      </span>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
              </Link>

              <div className="md:p-3 p-2">
                <IconButton
                  aria-label="more"
                  id="basic-button"
                  aria-controls={open ? "basic-menu" : undefined}
                  aria-expanded={open ? "true" : undefined}
                  aria-haspopup="true"
                  onClick={handleClick}
                >
                  <MoreVertOutlined />
                </IconButton>

                <Menu
                  id="basic-menu"
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                  slotProps={{
                    list: {
                      "aria-labelledby": "basic-button",
                    },
                  }}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                  }}
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                >
                  {!application.is_rejected && !application.is_accepted && (
                    <>
                      <MenuItem
                        onClick={() =>
                          setConfirmStatus(() => ({
                            onAccept: () => applicationResponse("accept"),
                            isOpen: true,
                            title:
                              "Are you sure you want to accept this application?",
                            message: (
                              <p>
                                This teacher will be added to{" "}
                                <strong>{job?.school?.name}</strong> and{" "}
                                <strong>{job?.campus?.name}</strong> campus
                              </p>
                            ),
                          }))
                        }
                      >
                        <span className="text-green-600">Accept</span>{" "}
                      </MenuItem>
                      <MenuItem
                        onClick={() =>
                          setConfirmStatus(() => ({
                            onAccept: () => applicationResponse("reject"),
                            isOpen: true,
                            title:
                              "Are you sure you want to reject this application?",
                            message: "",
                            status: "danger",
                          }))
                        }
                      >
                        <span className="text-red-600">Reject</span>
                      </MenuItem>
                    </>
                  )}
                  <MenuItem>
                    {" "}
                    <Link to={`/job/detail/${job.id}`}>View Job</Link>{" "}
                  </MenuItem>
                </Menu>
              </div>
            </div>
            <div className="mt-3 md:px-3 px-2 ">
              <div className="">
                {application.is_accepted ? (
                  <span className="text-xs px-2 py-1 rounded-md bg-green-100 text-green-600">
                    Accepted
                  </span>
                ) : (
                  application.is_rejected && (
                    <span className="text-xs px-2 py-1 rounded-md bg-red-100 text-red-600">
                      Rejected
                    </span>
                  )
                )}
              </div>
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

export default JobApplicationDetails;
