import { X } from "lucide-react";
import { Link } from "react-router-dom";
import SideMenu from "./SideMenu";
import UserMenu from "./UserMenu";

function SideNav({ menuItems, toggleDrawer, menuHeader, otherComponents }) {
  return (
    <>
      <div className="w-full md:border-r px-2 pb-20 md:pb-0 md:border-r-neutral-100 h-screen justify-items-center flex flex-col relative">
        <div className="pt-4 px-4 flex items-center gap-4">
          <X className="text-gray-500" />
          <Link
            to={"/"}
            className="rounded-lg flex items-center justify-center  cursor-pointer"
          >
            <img src="/images/wordmark.png" className="w-38 md:w-38" alt="" />
          </Link>
        </div>

        <div className="mt-10 overflow-y-auto overflow-x-hidden">
          {menuHeader && (
            <p className="text-xl font-semibold mb-5">{menuHeader}</p>
          )}
          <SideMenu menuItems={menuItems} />
        </div>
        {otherComponents && <div className="mt-5">{otherComponents}</div>}

        <UserMenu />
      </div>
    </>
  );
}

export default SideNav;
