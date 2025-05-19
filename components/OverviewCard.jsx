import React from "react";
import { Link } from "react-router-dom";

function OverviewCard({ children, title, Icon, number }) {
  return (
    <div className="shadow-lg rounded-xl xl:p-6 p-4 sm:w-[30%] w-[45%] md:w-[30%] bg-white relative border border-neutral-200">
      <p className="text-base leading-4 text-gray-600">{title}</p>
      <div className="flex flex-row justify-between gap-10 justify-items-center xl:mt-4 mt-2">
        <p className="text-3xl font-semibold text-gray-800">
          {number}
        </p>
        <Icon className="text-blue-400" width={20} />
      </div>
      {/* <div className="mt-10">
                  <Link to={"/admin/teachers"} className="text-black">
                    See all
                  </Link>
                </div> */}
    </div>
  );
}

export default OverviewCard;
