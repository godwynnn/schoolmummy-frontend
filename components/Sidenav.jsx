import { Link } from "react-router-dom";
import SideMenu from "./SideMenu";

function SideNav({ menuItems }) {
  return (
    <>
      <div className="w-full bg-white">
        <div
          id="classroom-side-nav"
          className="h-screen md:w-40 md:border-r bg-white md:border-r-neutral-200  justify-items-center flex flex-col"
        >
          <div className="text-center mt-3 p-2 px-5">
            <Link to={menuItems && menuItems?.filter((item,_)=>item.title == 'Dashboard')[0]?.to || '/'} className="text-center flex justify-items-center items-center flex-col">
              <img src="/images/logo-full-h.png" className="" alt="" />
            </Link>
          </div>

          <div className="mt-5 flex flex-col items-center">
            <SideMenu menuItems={menuItems} />
          </div>
        </div>
      </div>
    </>
  );
}

export default SideNav;
