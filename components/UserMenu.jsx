import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
} from "@headlessui/react";
import {
  CreditCard,
  LogIn,
  LogOut,
  Stars,
  User2,
  UserStar,
} from "lucide-react";
import { Fragment } from "react";
import { Link, useNavigate } from "react-router-dom";

import toast from "react-hot-toast";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useModalContext } from "../contexts/ModalContext";
import { usePlanContext } from "../contexts/PlanContext";
import { useUserContext } from "../contexts/UserContext";
import { ENDPOINT } from "../utils/env";
import { submitRequest } from "../utils/submitRequest";
import Button from "./Button";

export default function UserMenu() {
  const { user, setUser } = useUserContext();
  const { plan } = usePlanContext();
  const navigate = useNavigate();
  const { setModalStatus } = useModalContext();
  const { setIsLoading } = useLoadingContext();

  const logOutUser = async () => {
    submitRequest({
      url: "/auth/logout",
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        if (response.status === "success") {
          setUser(false);
          localStorage.clear();
          navigate("/auth/login", { replace: true });
        }
      },
      onError: () => {
        toast.error("Log out failed");
      },
    });
  };

  const userMenuItems = [
    {
      title: plan?.name.toLowerCase() != "prime" ? "Upgrade plan" : "Billing",
      icon: plan?.name.toLowerCase() != "prime" ? Stars : CreditCard,
      to:
        plan?.name.toLowerCase() != "prime"
          ? "/account/choose-plan"
          : "/account?tab=billing",
    },
    {
      title: "Professional Profile",
      icon: UserStar,
      to: "/profile/professional",
    },
    { title: "Account", icon: User2, to: "/account" },
    // { title: "Billing", icon: CreditCard, to: "/account/billing" },
  ];

  if (user === null) return null;

  return (
    <div className="flex fixed bottom-0 z-50 border-t w-75 left-0 p-2 py-2 border-gray-200 bg-gray-50">
      {user ? (
        <div
          className="
            flex w-full items-center justify-center gap-2
            p-2 rounded-xl
            transition-colors
            group hover:bg-gray-100
          "
        >
          <div className="flex-1">
            <Popover className="relative">
              {({ open }) => (
                <>
                  <PopoverButton className="w-full outline-none flex items-center">
                    <div className="flex items-center gap-2 cursor-pointer">
                      {user.avatar ? (
                        <img
                          className="h-10 w-10 rounded-full border-2 border-gray-100"
                          src={ENDPOINT + user.avatar}
                          alt={user.first_name?.[0]}
                        />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-blue-50 border-2 border-gray-100 flex items-center justify-center">
                          <span className="text-xl">
                            {user.first_name?.[0] || "SM"}
                          </span>
                        </div>
                      )}

                      <div className="flex-1 flex justify-start text-left flex-col gap-1">
                        <p className="leading-none truncate text-sm">
                          {user.first_name}
                        </p>
                        {plan && (
                          <p className="text-xs text-gray-500 capitalize">
                            {plan.name}
                          </p>
                        )}
                      </div>
                    </div>
                  </PopoverButton>

                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="opacity-0 translate-y-1"
                    enterTo="opacity-100 translate-y-0"
                    leave="transition ease-in duration-150"
                    leaveFrom="opacity-100 translate-y-0"
                    leaveTo="opacity-0 translate-y-1"
                  >
                    <PopoverPanel
                      className="
                        absolute bottom-full left-0 mb-2
                        z-50 w-[230px] p-2
                      "
                    >
                      <div className="rounded-2xl border border-gray-300 bg-white shadow-xl overflow-hidden p-1">
                        <ul>
                          {userMenuItems.map((item, index) => (
                            <li key={index}>
                              <Link
                                to={item.to}
                                className="flex items-center gap-4 px-3 py-2 rounded-xl text-sm text-gray-900 border-gray-200 hover:bg-gray-100"
                              >
                                <item.icon
                                  size={16}
                                  className="text-gray-600"
                                />
                                {item.title}
                              </Link>
                            </li>
                          ))}

                          <li>
                            <button
                              onClick={logOutUser}
                              className="w-full text-left text-sm rounded-xl cursor-pointer flex items-center gap-4 px-3 py-2 border-gray-200 hover:bg-gray-100
                                text-gray-900"
                            >
                              <LogOut size={16} className="text-gray-600" />
                              Log out
                            </button>
                          </li>
                        </ul>

                        {/* <div className="mt-5 flex justify-center gap-1 text-xs p-2 bg-blue-50 rounded-3xl">
                          <Link to="/privacy">Privacy Policy</Link>
                          <span>|</span>
                          <Link to="/terms">Terms of Service</Link>
                        </div> */}
                      </div>
                    </PopoverPanel>
                  </Transition>
                </>
              )}
            </Popover>
          </div>

          {plan?.name.toLowerCase() !== "prime" && (
            <div className="w-20 flex justify-center">
              <Button
                text="Upgrade"
                to="/account/choose-plan"
                className="
                  bg-white border border-gray-300 text-xs
                  rounded-full text-black
                  group-hover:bg-gray-100
                "
                color="white"
              />
            </div>
          )}
        </div>
      ) : (
        <Button fullWidth Icon={LogIn} to="/auth/login" text="Login" />
      )}
    </div>
  );
}
