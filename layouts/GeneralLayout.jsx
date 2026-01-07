import { Outlet } from "react-router-dom";

function GeneralLayout() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-white items-center flex p-2 border-b border-gray-300">
        <img
          alt="SchoolMummy"
          src="/images/logo-full-h.png"
          className="h-8 w-auto"
        />
      </div>
      <div className="bg-gray-200 flex flex-col items-center p-4">
        <div className="w-full">

        <Outlet></Outlet>
        </div>
      </div>
    </div>
  );
}

export default GeneralLayout;
