import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AutoPlayVideo from "../AutoPlayVideo";
import StatusInsightBar from "./StatusInsightBar";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function CommentCard({ comment, setActiveComment }) {
  const [showMoreComment, setShowMoreComment] = useState(false);

  return (
    <div className="border-b border-gray-100 w-full">
      <div
        className="hover:bg-gray-50 md:p-3 p-2 pb-0 flex flex-row flex-wrap items-start relative z-0 cursor-pointer"
        onClick={() => setActiveComment(() => comment)}
      >
        <div className="">
          {comment.user.avatar ? (
            <img
              className="md:w-10 md:h-10 w-10 h-10 rounded-full"
              src={ENDPOINT + comment.user.avatar}
              alt={comment?.user.first_name}
            />
          ) : (
            <div className="md:w-10 md:h-10 w-10 h-10 rounded-full bg-green-200 text-3xl items-center justify-center flex">
              {comment?.user.first_name[0]}
            </div>
          )}
        </div>
        <div className="flex-1 flex-col flex">
          <div className="px-3">
            <div className="flex-col md:flex-row flex flex-wrap md:gap-1 md:items-center md:text-lg">
              <p className="font-semibold  text-gray-900 leading-none text-sm">
                {comment.user.first_name} {comment.user.last_name}
              </p>
              <p className="text-gray-500  leading-none text-sm">
                {comment.user.username && "@" + comment.user.username}
              </p>
            </div>
            <div>
              <div className="mt-1">
                <p className="text-sm" style={{ whiteSpace: "pre-wrap" }}>
                  {showMoreComment ? comment.text : comment.text.slice(0, 280)}
                </p>
                <div>
                  {comment.text.length > 280 && (
                    <button
                      className="text-blue-500 text-sm cursor-pointer relative hover:underline"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowMoreComment((current) => !current);
                      }}
                    >
                      {showMoreComment ? "Show less" : "Show more"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-5">
            <StatusInsightBar
              likes={comment.liked_by.length}
              views={comment.viewed_by.length}
              replies={comment.replies.length}
              content={comment}
              status_id={comment.status}
              content_type={"comment"}
              hideLink
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CommentCard;
