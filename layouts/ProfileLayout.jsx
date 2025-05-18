import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

function ProfileLayout() {
  return (
    <div className="h-full bg-white p-10">
      <div className="flex flex-1 flex-col justify-center sm:mx-auto w-full md:w-lg border p-5 sm:px-20 border-neutral-200 rounded-2xl">
        <div className="mb-15">
          <img
            alt="SchoolMummy"
            src="/images/logo-full-h.png"
            className="mx-auto h-10 w-auto"
          />
        </div>
        <Outlet></Outlet>
      </div>
    </div>
  );
}

export default ProfileLayout;
