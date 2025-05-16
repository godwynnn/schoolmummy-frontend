import React from "react";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { Login, Logout } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";

import { UserCircleIcon } from "@heroicons/react/24/outline";
import { logout } from "../utils/auth";
import { useUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";

function UserAccountMenu({ menuItems }) {
  const { user, setUser } = useUserContext();
  const navigate = useNavigate();
  const logOutUser = async () => {
    logout()
      .then((response) => {
        if (response) {
          setUser(() => false);
          navigate("/auth/login", { replace: true });
          localStorage.clear();
        }
      })
      .catch((error) => {
        toastMessage("error", "Log out failed");
      });
  };

  return (
    <div
      className="flex justify-end flex-1 flex-row
               pr-5"
    >
      <Popover className={""}>
        <PopoverButton className="cursor-pointer hover:text-gray-900 rounded-md text-sm flex items-center justify-items-center outline-0">
          <UserCircleIcon width={25} color={"black"}></UserCircleIcon>
        </PopoverButton>
        <PopoverPanel
          transition
          className="overflow-y-auto absolute bg-white md:w-[250px] drop-shadow-2xl flex-col mt-7 rounded-lg flex right-2 transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
        >
          <div className="">
            <p className="p-3 px-4">
              {user && (
                <p>
                  <span className="font-semibold text-gray-600">
                    {user.first_name} {user.last_name}
                  </span>
                </p>
              )}
            </p>
            <div className="">
              <ul>
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={item.to}
                      className="flex-row hover:bg-gray-100 py-2 px-4 border-t border-t-gray-200 flex items-center"
                    >
                      <span className="mr-4">
                        <item.icon fontSize="small" />
                      </span>
                      <span>{item.title}</span>
                    </Link>
                  </li>
                ))}

                <li>
                  {user ? (
                    <a
                      onClick={logOutUser}
                      className="flex-row hover:bg-gray-100 py-2 cursor-pointer px-4 border-t border-t-gray-200 items-center flex text-red-700"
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
    </div>
  );
}

export default UserAccountMenu;
