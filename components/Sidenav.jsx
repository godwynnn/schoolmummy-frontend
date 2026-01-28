import { X } from "lucide-react";
import { Link } from "react-router-dom";
import SideMenu from "./SideMenu";
import UserMenu from "./UserMenu";

function SideNav({ menuItems, toggleDrawer, menuHeader, otherComponents }) {
  return (
    <>
      <div className="w-full md:border-r px-0 pb-20 md:pb-0 md:border-r-neutral-100 justify-items-center flex flex-col relative">
        <div className="pt-4 px-3 flex items-center gap-3">
          <span className="hover:bg-gray-200 cursor-pointer h-10  flex items-center justify-center p-0 w-10 rounded-full">
            <X className="text-gray-700" />
          </span>
          <Link
            to={"/"}
            className="rounded-lg flex items-center justify-center  cursor-pointer"
          >
            <img src="/images/logo.png" className="w-8 md:w-8" alt="" />
          </Link>
        </div>

        <div className="mt-10 overflow-y-auto overflow-x-hidden">
          {menuHeader && (
            <p className="text-xl font-semibold mb-5">{menuHeader}</p>
          )}
          <SideMenu menuItems={menuItems} />
        </div>
        {otherComponents && <div className="mt-5">{otherComponents}</div>}
        {/* <InstallButton /> */}
        <UserMenu />
      </div>
    </>
  );
}

export default SideNav;
