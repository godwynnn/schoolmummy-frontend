import React from "react";
import { Link } from "react-router-dom";

function OverviewCard({ children, title, Icon, number }) {
  return (
    <div className="rounded-xl xl:p-6 p-4 flex-1 min-w-[150px] max-w-[50%] bg-blue-50 relative border-neutral-200">
      <p className="text-base text-gray-800 font-semibold">{title}</p>
      <div className="flex flex-row justify-between justify-items-center xl:mt-4 mt-2">
        <p className="text-3xl font-semibold h-[50px] w-[50px] bg-blue-100 items-center justify-center flex rounded-full">
          {number || 0}
        </p>
        <Icon className="text-blue-400" width={20} />
      </div>
      {/* <div className="mt-10">
                  <Link to={"/sms/admin/teachers"} className="text-black">
                    See all
                  </Link>
                </div> */}
    </div>
  );
}

export default OverviewCard;
