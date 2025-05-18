import React from "react";
import { Link, Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="h-full bg-white px-6 py-12 lg:px-8">
      <div className="flex flex-1 flex-col justify-center sm:mx-auto w-full md:w-lg border p-5 sm:px-20 border-neutral-200 rounded-2xl">
        <div className="mb-15">

        <img
          alt="SchoolMummy"
          src="/images/logo-full-h.png"
          className="mx-auto h-10 w-auto"
        />
        </div>
        <Outlet></Outlet>

        <div className="flex flex-row gap-3 items-center justify-center mt-20 text-xs">
          <Link to={"/privacy"}>Privacy Policy</Link> <span>|</span>
          <Link to={"/terms"}>Terms of Service</Link>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
