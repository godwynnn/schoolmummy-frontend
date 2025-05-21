import React from "react";
import { Link } from "react-router-dom";
import { useDashboardContext } from "../../contexts/admin/DashboardContext";
import RequestCard from "../../components/RequestCard";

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
            <RequestCard request={request} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ForYou;
