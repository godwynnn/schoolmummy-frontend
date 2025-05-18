import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

function GeneralLayout() {
  return (
    <div className="h-full bg-white">
      <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto w-full sm:w-[1000px] border p-10 border-neutral-200 rounded-3xl">
          <img
            alt="SchoolMummy"
            src="/images/logo-full-h.png"
            className="mx-auto h-10 w-auto"
          />
          <div className="mt-10">

          <Outlet></Outlet>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GeneralLayout;
