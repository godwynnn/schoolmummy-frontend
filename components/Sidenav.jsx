import { Link } from "react-router-dom";
import SideMenu from "./SideMenu";

function SideNav({ menuItems }) {
  return (
    <>
      <div className="w-full bg-white  md:border-r md:border-r-neutral-100 min-h-screen">
        <div
          className=" justify-items-center flex flex-col"
        >
          <div className="mt-3">
            <Link to={menuItems && menuItems?.filter((item,_)=>item.title == 'Dashboard')[0]?.to || '/'} className="">
              <img src="/images/logo-full-h.png"  className="w-52 md:w-60" alt="" />
            </Link>
          </div>

          <div className="mt-5">
            <SideMenu menuItems={menuItems} />
          </div>
        </div>
      </div>
    </>
  );
}

export default SideNav;
