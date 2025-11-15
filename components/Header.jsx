import AIDropdown from "../pages/ai/components/AIDropdown";
import BusinessToolsDropdown from "./BusinessToolsDropdown";
import MobileSideBar from "./MobileSideBar";
import UserAccountMenu from "./UserAccountMenu";
export default function Header({
  menuItems,
  userAccountMenuItems,
  hideSideBar,
  rightComponent,
}) {
  return (
    <div
      className={`p-3 text-black justify-between items-center flex-row border-b-1 border-b-gray-100 flex bg-white flex-1 w-full relative h-16`}
    >
      <div className="flex-row w-full flex justify-between relative items-center">
        <div className="flex flex-row items-center">

        {!hideSideBar && <MobileSideBar menuItems={menuItems}></MobileSideBar>}
        <div className=" rounded-full text-xs p-1 text-gray-600 px-2 bg-teal-50">
          Beta
        </div>
        <BusinessToolsDropdown />
        </div>
        {rightComponent && (
          <div className="text-xs  flex items-center ml-10 md:ml-0">
            {rightComponent}
          </div>
        )}

        <div className="flex flex-row gap-2 items-center justify-center">
          <div className="">
           <AIDropdown />
          </div>
          <UserAccountMenu menuItems={userAccountMenuItems} />
        </div>
      </div>
    </div>
  );
}
