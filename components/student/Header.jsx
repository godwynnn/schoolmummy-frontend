
// import { UseCartContext } from '../contexts/CartContext';
import { useUserContext } from "../../contexts/UserContext";
import MobileSideBar from "../MobileSideBar";
import UserAccountMenu from "../UserAccountMenu";

export default function Header({ menuItems, userAccountMenuItems }) {
  const { user, setUser } = useUserContext();


  return (
    <div
      className={`p-3 text-black justify-between items-center flex-row border-b-1 border-b-gray-200 flex bg-white flex-1 w-full z-10 h-16`}
    >
      <MobileSideBar menuItems={menuItems} ></MobileSideBar>
      <div className="flex flex-1 items-center ">
                <div className=" rounded-full text-xs p-1 text-gray-600 px-2 bg-teal-50">Beta</div>

      <UserAccountMenu menuItems={userAccountMenuItems} />

      </div>

    </div>
  );
}
