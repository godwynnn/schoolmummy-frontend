import { Link } from "react-router-dom";
import SideMenu from "./SideMenu";

function SideNav({ menuItems, menuHeader, otherComponents }) {
  return (
    <>
      <div className="w-full md:border-r px-2 md:border-r-neutral-100 h-screen justify-items-center flex flex-col">
        <div className="pt-4 px-1">
          <Link
            to={"/"}
            className="rounded-lg flex items-center justify-center h-10 w-10 hover:bg-gray-100 cursor-pointer"
          >
            <img src="/images/favicon.png" className="w-8 md:w-8" alt="" />
          </Link>
        </div>

        <div className="mt-10 overflow-y-auto overflow-x-hidden">
          {menuHeader && <p className="text-2xl font-semibold mb-5">{menuHeader}</p>}
          <SideMenu menuItems={menuItems} />
        </div>
        {otherComponents && <div className="mt-5">{otherComponents}</div>}
      </div>
    </>
  );
}

export default SideNav;
