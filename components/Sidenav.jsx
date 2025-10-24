import { Link } from "react-router-dom";
import SideMenu from "./SideMenu";

function SideNav({ menuItems, otherComponents }) {
  return (
    <>
      <div className="w-full md:border-r px-2 md:border-r-neutral-100 h-screen justify-items-center flex flex-col">

          <div className="pt-4 px-3">
            <Link to={menuItems && menuItems?.filter((item,_)=>item.title == 'Dashboard')[0]?.to || '/'} className="">
              <img src="/images/logo-full-h.png"  className="w-40 md:w-40" alt="" />
            </Link>
          </div>

          <div className="mt-10 overflow-y-auto overflow-x-hidden">
            <SideMenu menuItems={menuItems} />
          </div>
          {
            otherComponents && 
          <div className="mt-5">
            {otherComponents}
          </div>
          }
        </div>
      
    </>
  );
}

export default SideNav;
