import React from "react";
import { Link } from "react-router-dom";
import { useDashboardContext } from "../../contexts/admin/DashboardContext";
import RequestCard from "../../components/RequestCard";

function ForYou() {
  const { dashboard } = useDashboardContext();
  return (
    <div className="md:p-5 p-3">
      <div className="container pb-3 ">
        <p className="text-xl font-semibold">
          For You
        </p>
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
