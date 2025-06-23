import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AutoPlayVideo from "../AutoPlayVideo";
import StatusInsightBar from "./StatusInsightBar";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function ReplyCard({ reply }) {
  const [showMoreReply, setShowMoreReply] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="border-b border-gray-100 w-full md:p-3 p-2">
      <div
        className="flex flex-row gap-2 flex-wrap relative z-0"
       
      >
        <div className="">
          {reply.user.avatar ? (
            <img
              className="md:w-10 md:h-10 w-10 h-10 rounded-full"
              src={ENDPOINT + reply.user.avatar}
              alt={reply?.user.first_name}
            />
          ) : (
            <div className="md:w-10 md:h-10 w-10 h-10 rounded-full bg-green-200 text-3xl items-center justify-center flex">
              {reply?.user.first_name[0]}
            </div>
          )}
        </div>
        <div className="flex-1 flex-col flex">
          <div className="px-3">
            <div className="flex-col flex flex-wrap md:gap-1 md:text-lg cursor-pointer"  onClick={() => navigate(`/${reply.user.username}`)}>
              <p className="font-semibold  text-gray-900 leading-none text-sm hover:underline ">
                {reply.user.first_name} {reply.user.last_name}
              </p>
              <p className="text-gray-500  leading-none text-sm">
                {reply.user.username && "@" + reply.user.username}
              </p>
            </div>
            <div>
              <div className="mt-1">
                <p className="text-sm" style={{ whiteSpace: "pre-wrap" }}>
                  {showMoreReply ? reply.text : reply.text.slice(0, 280)}
                </p>
                <div>
                  {reply.text.length > 280 && (
                    <button
                      className="text-blue-500 text-sm cursor-pointer relative hover:underline"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowMoreReply((current) => !current);
                      }}
                    >
                      {showMoreReply ? "Show less" : "Show more"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-5">
            <StatusInsightBar
              likes={reply.likes}
              views={reply.views}
              content={reply}
              status_id={reply.status}
              content_type={"reply"}
              hideComment
              hideView
              hideLink
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReplyCard;
