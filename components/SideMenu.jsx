import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function SideMenu({ menuItems }) {
  const [activeTab, setActiveTab] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname && menuItems) {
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
        {menuItems && menuItems.map((item, index) => (
          <li key={index} className="">
            <Link
              onClick={() => setActiveTab(() => index)}
              to={item.to}
              className={`flex-col flex justify-items-center items-center hover:bg-teal-50 w-[120px] ${
                activeTab == index ? "bg-teal-50" : ""
              } rounded-2xl p-2 px-4`}
            >
              <item.icon width={20} color="black" />
              <span className="text-xs mt-0 font-semibold">
                {item.title}
              </span>{" "}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default SideMenu;
