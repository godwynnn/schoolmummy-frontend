import MobileSideBar from "./MobileSideBar";
import UserAccountMenu from "./UserAccountMenu";
export default function Header({ menuItems, userAccountMenuItems, hideSideBar, rightComponent }) {

  return (
    <div
      className={`p-3 text-black justify-between items-center flex-row border-b-1 border-b-gray-100 flex bg-white flex-1 w-full relative h-16`}
    >
      <div className="flex-row w-full flex justify-between relative items-center">
       {!hideSideBar && <MobileSideBar menuItems={menuItems}></MobileSideBar>} 
        {
          rightComponent && <div className="text-xs  flex items-center ml-10 md:ml-0">{rightComponent}</div>
        }
  
        <UserAccountMenu menuItems={userAccountMenuItems} />
      </div>
    </div>
  );
}
