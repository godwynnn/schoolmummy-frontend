import { Link, Outlet } from "react-router-dom";

function GeneralLayout() {
  return (
    <div className="min-h-screen bg-white">
        <div className="p-2 px-1">
          <Link
            to={"/"}
            className="rounded-lg flex items-center justify-center h-10 w-10 hover:bg-gray-100 cursor-pointer"
          >
            <img src="/images/logo.png" className="w-8 md:w-8" alt="" />
          </Link>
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
