import React from "react";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { Login, Logout } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";

import { PencilIcon, UserCircleIcon } from "@heroicons/react/24/outline";
import { logout } from "../utils/auth";
import { useUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";
import { ENDPOINT } from "../utils/env";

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
    <div className="flex justify-end flex-1 flex-row">
      <Popover className={""}>
        <PopoverButton className="cursor-pointer hover:text-gray-900 rounded-md text-sm flex items-center justify-items-center outline-0">
          <p className="">
            {user.avatar ? (
              <img
                className="md:w-10 md:h-10 h-10 w-10 rounded-full border-3 border-gray-100"
                src={ENDPOINT + user.avatar}
                alt={user.first_name[0]}
              />
            ) : (
              <div className="md:w-10 md:h-10 h-10 w-10 rounded-full bg-blue-50 border-3 border-gray-100 items-center justify-center flex">
                <span className="text-2xl">{user?.first_name[0]}</span>
              </div>
            )}
          </p>
        </PopoverButton>
        <PopoverPanel
          transition
          className="overflow-y-auto absolute bg-white w-[300px] drop-shadow-2xl flex-col mt-2 rounded-3xl flex right-0 transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
        >
          {({ close }) => (
            <div className="">
              <div className="pt-5 flex justify-center">
                <p className="relative h-15 w-15">
                  {user.avatar ? (
                    <img
                      className="md:w-15 md:h-15 h-15 w-15 mx-auto rounded-full"
                      src={ENDPOINT + user.avatar}
                      alt={user.first_name[0]}
                    />
                  ) : (
                    <div className="md:w-15 md:h-15 h-15 w-15 rounded-full mx-auto bg-blue-50 items-center justify-center flex relative">
                      <span className="text-3xl">{user?.first_name[0]}</span>
                    </div>
                  )}
                  <Link
                    to={"/account/profile/upload-avatar"}
                    className="h-6 w-6 rounded-full bg-white absolute bottom-0 hover:bg-gray-100 -right-1 flex items-center justify-center border border-neutral-300"
                  >
                    <PencilIcon width={14} className="" />
                  </Link>
                </p>
              </div>
              {user && (
                <p className="text-center">
                  <span className="font-semibold text-gray-600">
                    {user.first_name} {user.last_name}
                  </span>
                </p>
              )}
              {
                <div className="flex justify-center text-xs">
                  <span className="text-blue-500 border-blue-500 px-2  border rounded-md">
                    {user.is_student
                      ? "Student"
                      : user.is_teacher
                      ? "Teacher"
                      : "Admin"}
                  </span>
                </div>
              }
              <div className="mt-5">
                <ul>
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <Link
                        onClick={close}
                        to={item.to}
                        className="flex-row hover:bg-gray-100 py-2 px-5 border-t border-t-gray-200 flex items-center"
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
                        className="flex-row hover:bg-gray-100 py-2 cursor-pointer px-5 border-t border-t-gray-200 items-center flex text-red-700"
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
                <div className="flex flex-row gap-3 items-center justify-center mt-5 text-xs p-4 px-2 bg-blue-50 rounded-full">
                  <Link to={"/privacy"}>Privacy Policy</Link> <span>|</span>
                  <Link to={"/terms"}>Terms of Service</Link>
                </div>
              </div>
            </div>
          )}
        </PopoverPanel>
      </Popover>
    </div>
  );
}

export default UserAccountMenu;
