import React from 'react'
import StatusInsightBar from './StatusInsightBar'

function StatusBody({status}) {
  return (
               <div className="md:p-3 p-2">
              <div
                className="flex flex-row gap-2 flex-wrap items-center relative z-0 cursor-pointer"
                onClick={() => navigate(`/${status.user.username}`)}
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
                <div className="flex-1 flex-col flex gap-1">
                  <div className="flex-col flex flex-wrap md:gap-1 md:text-lg">
                    <p className="font-semibold  text-gray-900 leading-none text-sm hover:underline">
                      {status.user.first_name} {status.user.last_name}
                    </p>
                    <p className="text-gray-500  leading-none text-sm">
                      {status.user.username && "@" + status.user.username}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-3 text-base px-3">
                <p className="" style={{ whiteSpace: "pre-wrap" }}>
                  {status.comment}
                </p>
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
  )
}

export default StatusBody