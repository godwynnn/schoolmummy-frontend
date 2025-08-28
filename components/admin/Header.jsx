import { useUserContext } from "../../contexts/UserContext";
import { usePlanContext } from "../../contexts/PlanContext";
import MobileSideBar from "../MobileSideBar";
import UserAccountMenu from "../UserAccountMenu";

export default function Header({ menuItems, userAccountMenuItems }) {
  const { user, setUser } = useUserContext();
  const { plan } = usePlanContext();


  return (
    <div
      className={`p-3 text-black justify-between items-center flex-row border-b-1 border-b-gray-200 flex bg-white flex-1 w-full h-16`}
    >
      <div className="flex-row w-full flex justify-between relative items-center">
        <MobileSideBar menuItems={menuItems}></MobileSideBar>
        <UserAccountMenu menuItems={userAccountMenuItems} />
      </div>
    </div>
  );
}
