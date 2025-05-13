import React from "react";
import { Outlet } from "react-router-dom";

function AuthLayout() {
 
  return (
    <div className="h-full bg-white px-6 py-12 lg:px-8">
      <div className="flex flex-1 flex-col justify-center sm:mx-auto sm:w-full sm:max-w-sm border p-5 border-neutral-200 rounded-lg">
        <img
          alt="SchoolMummy"
          src="/images/logo-full-h.png"
          className="mx-auto h-10 w-auto"
        />
      <Outlet></Outlet>
    </div>
    </div>
  );
}

export default AuthLayout;
