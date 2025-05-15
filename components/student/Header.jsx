import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import {
  CreditCard,
  HelpOutline,
  Login,
  Logout,
  Menu,
  Person,
  PersonOutline,
  ShoppingCart,
} from "@mui/icons-material";
import { Link } from "react-router-dom";

// import { UseCartContext } from '../contexts/CartContext';
import {
  BuildingOfficeIcon,
  ComputerDesktopIcon,
  CreditCardIcon,
  HomeIcon,
  PowerIcon,
  ShoppingBagIcon,
  TableCellsIcon,
  UserCircleIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import { useUserContext } from "../../contexts/UserContext";
import { logout } from "../../utils/auth";
import Ping from "../Ping";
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
      <UserAccountMenu menuItems={userAccountMenuItems} />

      </div>

    </div>
  );
}
