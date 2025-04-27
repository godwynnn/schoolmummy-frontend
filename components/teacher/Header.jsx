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
  CreditCardIcon,
  PowerIcon,
  ShoppingBagIcon,
  UserCircleIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import MobileSideBar from "./MobileSideBar";
import { UseUserContext } from "../../contexts/UserContext";
import { UseTeacherPlanContext } from "../../contexts/teacher/TeacherPlanContext";
import { logout } from "../../utils/auth";
import Ping from "../Ping";

export default function Header({ mode }) {
  const { user, setUser } = UseUserContext();
  const { plan } = UseTeacherPlanContext();

  const destroyUserData = () => {
    logout().then((response) => {
      if (response) {
        setUser(() => false);
        localStorage.clear();
      }
    });
  };
  return (
    <div
      className={`justify-center p-3 text-black border-b-1 border-b-gray-200 fixed w-full z-20 pr-40 h-16 bg-white`}
    >
      <div className="flex-row w-full flex justify-between relative items-center">
        <div className="text-xs  flex items-center">
          {plan ? (
            plan.name.toLowerCase() == "free" ? (
              <div className="p-1 rounded-full bg-gray-200 flex flex-row gap-1 items-center">
                <span className="text-black px-3 rounded-full p-2 ">Free</span>
                <Link
                  className="text-black bg-amber-200 p-2 hover:bg-amber-300 px-5 font-bold rounded-full "
                  to={"/teacher/choose-plan"}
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
                        to={"/teacher/profile/billing"}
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
        </div>
        <div className="flex justify-end flex-row flex-[2.5] lg:visible ">
          <div className="flex-row gap-5 flex items-center justify-items-center">
            <Popover>
              <PopoverButton className="hover:bg-gray-200 hover:text-gray-900 rounded-md text-sm flex justify-items-center">
                <UserCircleIcon width={25} color={"black"}></UserCircleIcon>
              </PopoverButton>
              <PopoverPanel
                transition
                className="overflow-y-auto absolute bg-white w-[300px] drop-shadow-2xl flex-col mt-5 flex -translate-x-1/2 transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
              >
                <div className="">
                  <p className="p-3">
                    {user && (
                      <p>
                        <span className="font-semibold text-gray-600">
                          {user.first_name} {user.last_name}
                        </span>{" "}
                      </p>
                    )}
                  </p>
                  <div className="">
                    <ul>
                      <li>
                        <Link
                          to={"/teacher/profile"}
                          className="flex-row hover:bg-gray-100 py-2 px-3 border-t border-t-gray-200 flex items-center"
                        >
                          <span className="mr-4">
                            <PersonOutline fontSize="small"></PersonOutline>
                          </span>
                          <span>Profile</span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          to={"/teacher/profile/billing"}
                          className="flex-row hover:bg-gray-100 py-2 px-3 border-t border-t-gray-200 flex items-center"
                        >
                          <span className="mr-4">
                            <CreditCard fontSize="small" />
                          </span>
                          <span>Billing</span>
                        </Link>
                      </li>

                      <li>
                        {user ? (
                          <a
                            onClick={destroyUserData}
                            className="flex-row hover:bg-gray-100 py-2 cursor-pointer px-3 border-t border-t-gray-200 items-center flex text-red-700"
                          >
                            <span className="mr-4">
                              <Logout fontSize="small" />
                            </span>
                            <span>Logout</span>
                          </a>
                        ) : (
                          <Link
                            to={"auth/login"}
                            className="items-center hover:bg-gray-100 py-2 px-3 border-t border-t-gray-200 flex-row flex text-red-700"
                          >
                            <span className="mr-4">
                              <Login fontSize="medium"></Login>
                            </span>
                            <span>Login</span>
                          </Link>
                        )}
                      </li>
                    </ul>
                  </div>
                </div>
              </PopoverPanel>
            </Popover>

            <Link to={"/about"}>
              <HelpOutline color={"black"} />
            </Link>

            <button className="cursor-pointer relative mr-5" onClick={() => ""}>
              <ShoppingBagIcon width={25} color={"black"} />
              <span
                className="absolute w-6 h-6 bg-blue-800 rounded-full top-[-5px] ml-3
               text-xs justify-center items-center flex text-white "
              >
                0
              </span>
            </button>
          </div>
        </div>
      </div>
      <MobileSideBar></MobileSideBar>
      {/* <Cart isOpen={cartNavStatus} setOpen={setCartNavStatus} /> */}
    </div>
  );
}
