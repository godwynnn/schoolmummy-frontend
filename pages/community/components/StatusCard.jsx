import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import StatusInsightBar from "./StatusInsightBar";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function StatusCard({ status, setActiveStatus }) {
  const [showMoreStatus, setShowMoreStatus] = useState(false);
  const [truncatedStatus, setTruncatedStatus] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (status.comment) {
      setTruncatedStatus(() => status.comment);
    }
  }, [status]);
  return (
    <div className="border-b border-gray-200 w-full">
      <div
        className="flex lg:hidden hover:bg-gray-50 md:p-3 md:pb-0 pb-0 p-2 flex-row flex-wrap items-start relative z-0 cursor-pointer"
        onClick={() =>
          // setActiveStatus(status)
          navigate(`/community/${status.user.username}/status/${status.id}`)
        }
      >
        <div className="">
          {status.user.avatar ? (
            <img
              className="md:w-10 md:h-10 w-10 h-10 rounded-full"
              src={ENDPOINT + status.user.avatar}
              alt={status?.user.first_name}
            />
          ) : (
            <div className="md:w-10 md:h-10 w-10 h-10 rounded-full bg-green-200 text-3xl items-center justify-center flex">
              {status?.user.first_name[0]}
            </div>
          )}
        </div>
        <div className="flex-1 flex-col flex">
          <div className="px-3">
            <div className="flex-col md:flex-row flex flex-wrap md:gap-1 md:items-center md:text-lg">
              <p className="font-semibold  text-gray-900 leading-none text-sm">
                {status.user.first_name} {status.user.last_name}
              </p>
              <p className="text-gray-500  leading-none text-sm">
                {status.user.username && "@" + status.user.username}
              </p>
            </div>
            <div>
              <div className="">
                <p className="text-sm" style={{ whiteSpace: "pre-wrap" }}>
                  {showMoreStatus
                    ? status.comment
                    : status.comment.slice(0, 280)}
                </p>
                <div>
                  {status.comment.length > 280 && (
                    <button
                      className="text-blue-500 text-sm cursor-pointer relative hover:underline"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowMoreStatus((current) => !current);
                      }}
                    >
                      {showMoreStatus ? "Show less" : "Show more"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-5">
            <StatusInsightBar
              likes={status.liked_by.length}
              views={status.viewed_by.length}
              replies={status.comments_count}
              link={`${document.location.host}/community/${status.user.username}/status/${status.id}`}
              content={status}
              status_id={status.id}
              content_type={"status"}
            />
          </div>
        </div>
      </div>
      <div
        className="hidden lg:flex hover:bg-gray-50 md:p-3 md:pb-0 pb-0 p-2 flex-row flex-wrap items-start relative z-0 cursor-pointer"
        onClick={() =>
          setActiveStatus(status)
        }
      >
        <div className="">
          {status.user.avatar ? (
            <img
              className="md:w-10 md:h-10 w-10 h-10 rounded-full"
              src={ENDPOINT + status.user.avatar}
              alt={status?.user.first_name}
            />
          ) : (
            <div className="md:w-10 md:h-10 w-10 h-10 rounded-full bg-green-200 text-3xl items-center justify-center flex">
              {status?.user.first_name[0]}
            </div>
          )}
        </div>
        <div className="flex-1 flex-col flex">
          <div className="px-3">
            <div className="flex-col md:flex-row flex flex-wrap md:gap-1 md:items-center md:text-lg">
              <p className="font-semibold  text-gray-900 leading-none text-sm">
                {status.user.first_name} {status.user.last_name}
              </p>
              <p className="text-gray-500  leading-none text-sm">
                {status.user.username && "@" + status.user.username}
              </p>
            </div>
            <div>
              <div className="">
                <p className="text-sm" style={{ whiteSpace: "pre-wrap" }}>
                  {showMoreStatus
                    ? status.comment
                    : status.comment.slice(0, 280)}
                </p>
                <div>
                  {status.comment.length > 280 && (
                    <button
                      className="text-blue-500 text-sm cursor-pointer relative hover:underline"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowMoreStatus((current) => !current);
                      }}
                    >
                      {showMoreStatus ? "Show less" : "Show more"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-5">
            <StatusInsightBar
              likes={status.liked_by.length}
              views={status.viewed_by.length}
              replies={status.comments_count}
              link={`${document.location.host}/community/${status.user.username}/status/${status.id}`}
              content={status}
              status_id={status.id}
              content_type={"status"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatusCard;
