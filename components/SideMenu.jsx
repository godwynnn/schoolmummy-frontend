import { Feedback, FeedbackOutlined } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function SideMenu({ menuItems }) {
  const [activeTab, setActiveTab] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname && menuItems) {
      setActiveTab(() =>
        menuItems.indexOf(
          menuItems.filter((item, index) => item.to.includes(pathname.split('/').slice(1,5).join('/')))[0]
        )
      );
    }
  }, []);

  return (
    <>
      <ul className="flex-col gap-2 flex p-0  w-max">
        {menuItems &&
          menuItems.map((item, index) => (
            <li key={index} className="">
              <Link
                onClick={() => setActiveTab(() => index)}
                to={item.to}
                className={`flex-row flex  gap-2 items-center hover:bg-teal-50 w-[200px] ${
                  activeTab == index ? "bg-teal-100" : ""
                } rounded-full p-1 px-4`}
              >
                {activeTab == index ? (
                 item.icon1? <item.icon1  width={20} color="black" />: <item.icon width={20} color="black" />
                ) : (
                 item.icon2 ? <item.icon2  width={20} color="black" />: <item.icon  width={20} color="black" />
                )}
                <span className={`mt-0 ${activeTab == index ? 'font-semibold':''} text-md`}>{item.title}</span>{" "}
              </Link>
            </li>
          ))}
            <li key={'feedback'} className="">
              <Link
                onClick={() => setActiveTab(() => menuItems?.length ? menuItems.length: 0)}
                to={"/comingsoon"}
                className={`flex-row flex  gap-2 items-center hover:bg-teal-50 w-[200px] ${
                  activeTab ==  menuItems?.length ? menuItems.length: 0 ? "bg-teal-50" : ""
                } rounded-full p-3 px-4`}
              >
                {activeTab ==  menuItems?.length ? menuItems.length: 0 ? (
                 <FeedbackOutlined  width={20} color="black" />
                ) : (
                <Feedback  width={20} color="black" />
                )}
                <span className={`mt-0 ${activeTab ==  menuItems?.length ? menuItems.length: 0 ? 'font-semibold':''} text-lg`}>Feedback</span>{" "}
              </Link>
            </li>
      </ul>
    </>
  );
}

export default SideMenu;
