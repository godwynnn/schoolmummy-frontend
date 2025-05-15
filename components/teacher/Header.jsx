import { Link } from "react-router-dom";
import { useUserContext } from "../../contexts/UserContext";
import { UseTeacherPlanContext } from "../../contexts/teacher/TeacherPlanContext";
import { logout } from "../../utils/auth";
import Ping from "../Ping";
import MobileSideBar from "../MobileSideBar";
import UserAccountMenu from "../UserAccountMenu";

export default function Header({ menuItems, userAccountMenuItems }) {
  const { user, setUser } = useUserContext();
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
      className={`p-3 text-black justify-between items-center flex-row border-b-1 border-b-gray-200 flex bg-white flex-1 w-full z-10 h-16`}
    >

      <MobileSideBar menuItems={menuItems} ></MobileSideBar>
      <div className="flex flex-1 items-center ">
        <div className="text-xs  flex items-center flex-1">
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
       <UserAccountMenu menuItems={userAccountMenuItems} />
      </div>
    </div>
  );
}
