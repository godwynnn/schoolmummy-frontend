import { CreditCard, PersonOutline } from "@mui/icons-material";
import { Link } from "react-router-dom";

import { useUserContext } from "../contexts/UserContext";
import { usePlanContext } from "../contexts/PlanContext";
import Ping from "./Ping";
import MobileSideBar from "./MobileSideBar";
import UserAccountMenu from "./UserAccountMenu";
import {
  BuildingOfficeIcon,
  ComputerDesktopIcon,
  HomeIcon,
} from "@heroicons/react/24/outline";

export default function Header({ menuItems, userAccountMenuItems, hideSideBar, rightComponent }) {
  const { user, setUser } = useUserContext();
  const { plan } = usePlanContext();


  return (
    <div
      className={`p-3 text-black justify-between items-center flex-row border-b-1 border-b-gray-100 flex bg-white flex-1 w-full relative h-16`}
    >
      <div className="flex-row w-full flex justify-between relative items-center">
       {!hideSideBar && <MobileSideBar menuItems={menuItems}></MobileSideBar>} 
        {
          rightComponent && <div className="text-xs  flex items-center ml-10 md:ml-0">{rightComponent}</div>
        }
        {/* <div className="text-xs  flex items-center ml-10 md:ml-0">
          {plan ? (
            plan.name.toLowerCase() == "free" ? (
              <div className="p-1 rounded-full bg-gray-200 flex flex-row gap-1 items-center">
                <span className="text-black px-3 rounded-full p-2 ">Free</span>
                <Link
                  className="text-black bg-amber-200 p-2 hover:bg-amber-300 px-5 font-bold rounded-full "
                  to={"/admin/sms/upgrade"}
                >
                  Upgrade
                </Link>
              </div>
            ) : (
              plan.name.toLowerCase() == "premium" && (
                <div className="p-1 rounded-full bg-gray-200 relative">
                  {plan.is_expired ? (
                    <>
                      <Ping></Ping>
                      <Link
                        className="text-black px-3 rounded-full p-1 bg-amber-200 hover:bg-amber-300 "
                        to={"/admin/sms/profile/billing"}
                      >
                        Premium
                      </Link>
                    </>
                  ) : (
                    <span className="text-black px-3 rounded-full p-1 bg-amber-400">
                      Premium
                    </span>
                  )}
                </div>
              )
            )
          ) : (
            false
          )}
        </div> */}
        <UserAccountMenu menuItems={userAccountMenuItems} />
      </div>
    </div>
  );
}
