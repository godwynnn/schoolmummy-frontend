import React from "react";
import { Link } from "react-router-dom";
import RequestCard from "../../components/RequestCard";
import { useDashboardContext } from "../../contexts/admin/DashboardContext";

function Home() {
  const { dashboard } = useDashboardContext();

  return (
    <div className="md:p-3 p-2">
      <div className="border p-5 mt-10 border-neutral-200 rounded-xl ">
        <div className=" flex justify-between">
          <span className="text-lg rounded-full p-1 bg-blue-50 px-3 font-semibold">
            For You
          </span>
          <Link
            to={"/admin/for-you"}
            className="text-black hover:bg-gray-100 px-2 rounded-full text-sm p-1"
          >
            See all
          </Link>
        </div>
        <div className="mt-10 flex flex-col items-center">
          <div className="flex flex-col gap-2 w-full items-center">
            {dashboard?.teacher_join_requests?.slice(0, 4).map((request, _) => (
              <RequestCard request={request} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
