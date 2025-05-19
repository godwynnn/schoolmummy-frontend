import React from 'react'
import { Link } from 'react-router-dom'
import { useDashboardContext } from '../../contexts/admin/DashboardContext';

function ForYou() {
  const { dashboard } = useDashboardContext();
  return (
    <div className="">
      <div className="container pb-3 ">
        <span className="text-lg rounded-full p-1 bg-gray-200 px-3 font-semibold">
          /For You
        </span>
      </div>
        <div className="mt-10 flex flex-col items-center">
          <div className="flex flex-col gap-2 w-full items-center">
            {dashboard?.teacher_join_requests?.map((request, _) => (
              <div className="rounded-lg border border-neutral-200 md:w-xl w-full">
                <Link
                  to={`/admin/join-request/${request.id}`}
                  className="p-3 block"
                >
                  <div className="flex justify-between">
                    <p className="text-gray-400 text-xs">Join Request</p>
                    <p className="text-gray-400 text-xs">
                      {request.is_accepted ? (
                        <span className="px-2 py-1 text-xs rounded-lg bg-green-50 text-green-900">
                          Accepted
                        </span>
                      ) : request.is_reject ? (
                        <span className="px-2 py-1 text-xs rounded-lg bg-red-50 text-red-900">
                          Rejected
                        </span>
                      ) : (
                        <span className="px-2 py-1 text-xs rounded-lg bg-blue-50 text-blue-900">
                          Pending
                        </span>
                      )}
                    </p>
                  </div>
                  <p className="text-sm">
                    {request.first_name} {request.last_name} requested to join{" "}
                    <strong>{request.school?.name}</strong>
                  </p>
                  <p className="text-gray-400 text-xs">
                    {new Date(request.date_time_added).toDateString()}
                  </p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
  )
}

export default ForYou