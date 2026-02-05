import { DownloadOutlined, MoreVertOutlined } from "@mui/icons-material";
import { IconButton, Menu, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import InlineItem from "../../components/InlineItem";
import PDFURLViewer from "../../components/PDFURLViewer";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useUserContext } from "../../contexts/UserContext";
import { ENDPOINT } from "../../utils/env";
import { submitRequest } from "../../utils/submitRequest";

function JobApplicationDetails() {
  const { confirmStatus, setConfirmStatus } = useConfirmContext();
  const { setIsLoading } = useLoadingContext();

  const [job, setJob] = useState(null);
  const { user } = useUserContext();
  const param = useParams();
  const jobId = param.jid;
  const applicationId = param.aid;
  const [application, setApplication] = useState(null);

  document.title = `Application - ${application?.user.first_name} ${application?.user.first_name} - SchoolMummy`;
  useEffect(() => {
    submitRequest({
      url: "/job/jobs",
      method: "GET",
      onSuccess: (response) => {
        if (response.status == "success") {
          setJob(() => response.jobs.find((job, _) => job.id == jobId));
        } else if (response.error) {
          setJob("");
          toast.error(response.error);
        }
      },
      onError: (response) => {
        setJob("");
        toast.error(response.error);
      },
    });
  }, []);

  useEffect(() => {
    if (job) {
      setApplication(
        () =>
          job.applications.filter(
            (application, _) => application?.id == applicationId,
          )[0],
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
    submitRequest({
      url: "/job/respond",
      data: {
        action: action,
        application_id: application.id,
        job_id: job.id,
      },
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toast.success(
            `Application ${
              action == "accept" ? "accepted" : "rejected"
            } successfully`,
          );

          setApplication(response.application);
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      },
      onError: (response) => {
        toast.error(response.error);
      },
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
                to={`/p/${application.user.username}`}
              >
                <div className="md:w-8 md:h-8 w-10 h-10">
                  {application.user.avatar ? (
                    <img
                      className="md:w-8 md:h-8 w-10 h-10 rounded-full"
                      src={ENDPOINT + application.user.avatar}
                      alt={application.user?.first_name}
                    />
                  ) : (
                    <div className="md:w-8 md:h-8 w-10 h-10 rounded-full bg-green-200 text-xl items-center justify-center flex">
                      {application.user?.first_name[0]}
                    </div>
                  )}
                </div>
                <div className="flex-1 flex-col flex gap-1">
                  <div className="flex-col md:flex-row flex flex-wrap md:gap-1 md:items-center">
                    <p className="font-medium  text-gray-900 leading-none">
                      {application.user.first_name} {application.user.last_name}
                    </p>
                    <p className="text-gray-500  leading-none">
                      {application.user.username &&
                        "@" + application.user.username}
                    </p>
                  </div>

                  <div className="flex flex-row flex-wrap gap-1 leading-none items-center">
                    {job?.subjects?.slice(0, 3).map((subject) => (
                      <InlineItem item={subject.name} key={subject.id} />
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
                              <p>This teacher will be added to your school</p>
                            ),
                          }))
                        }
                      >
                        <span className="text-green-600 text-sm">
                          Accept
                        </span>{" "}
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
                        <span className="text-red-600 text-sm">Reject</span>
                      </MenuItem>
                    </>
                  )}
                  <MenuItem>
                    {" "}
                    <Link to={`/job/detail/${job.id}`} className="text-sm">
                      View Job
                    </Link>{" "}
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
                  {application.cv ? (
                    <div className="w-full">
                      <div className="relative w-full border-neutral-300">
                        <div className=" bg-gray-100 rounded-xl p-2">
                          <div className="relative h-[200px] overflow-y-auto w-full p-5">
                            <PDFURLViewer
                              pdfUrl={`${ENDPOINT + application.cv}`}
                            />
                          </div>
                        </div>
                        <div className="mt-5">
                          <a
                            href={`${ENDPOINT + application.cv}`}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-5 py-2 bg-sky-400 hover:bg-sky-500 cursor-pointer rounded-full text-sm text-white font-semibold"
                          >
                            <DownloadOutlined />{" "}
                            {application.cv.split("/").at(-1).slice(0, 20) +
                              ".pdf"}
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
