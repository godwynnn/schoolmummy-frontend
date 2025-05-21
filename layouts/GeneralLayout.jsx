import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

function GeneralLayout() {
  return (
    <div className="h-full bg-white p-10">
          <img
            alt="SchoolMummy"
            src="/images/logo-full-h.png"
            className="mx-auto h-10 w-auto"
          />
          <div className="mt-10">

          <Outlet></Outlet>
          </div>
    </div>
  );
}

export default GeneralLayout;
