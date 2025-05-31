import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function GameMenu({ menuItems }) {
  const [activeTab, setActiveTab] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname) {
      setActiveTab(() =>
        menuItems.indexOf(
          menuItems.filter((item, index) => pathname.includes(item.to))[0]
        )
      );
    }
  }, [pathname]);
  return (
    <>
      <ul className="flex-col gap-5 flex p-0  w-max">
        {menuItems.map((item, index) => (
          <li key={index} className="">
            <Link
              onClick={() => setActiveTab(() => index)}
              to={item.to}
              className={`flex-col flex justify-items-center items-center hover:bg-purple-700 h-10 w-10 shadow-lg ${
                activeTab == index ? "bg-green-900" : "bg-amber-900"
              } rounded-full p-2 px-4`}
            >
              <item.icon width={20} color="white" htmlColor='white' />
              {/* <span className="text-xs mt-0 font-semibold text-white">
                {item.title}
              </span>{" "} */}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default GameMenu;
