import { ChatBubble, ChatBubbleOutline, ChatBubbleRounded, ChatOutlined, ChatRounded, Feedback, FeedbackOutlined } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function SideMenu({ menuItems }) {
  const [activeTab, setActiveTab] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname && menuItems) {
      setActiveTab(() =>
        menuItems.indexOf(
          menuItems.filter((item, index) =>pathname.toLowerCase().includes(item.to.toLowerCase()))[0]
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
                 item.icon2? <item.icon2  fontSize="medium" color="black" />: <item.icon fontSize="medium" color="black" />
                ) : (
                 item.icon1 ? <item.icon1  fontSize="medium" color="black" />: <item.icon  fontSize="medium" color="black" />
                )}
                <span className={`mt-0 ${activeTab == index ? 'font-semibold':''} text-md`}>{item.title}</span>{" "}
              </Link>
            </li>
          ))}
            {/* <li key={'feedback'} className="">
              <Link
                onClick={() => setActiveTab(() => menuItems?.length ? menuItems.length: 0)}
                to={"/feedback"}
                className={`flex-row flex  gap-2 items-center hover:bg-teal-50 w-[200px] ${
                  activeTab ==  menuItems?.length ? menuItems.length: 0 ? "bg-teal-50" : ""
                } rounded-full p-2 px-4`}
              >
                {activeTab ==  menuItems?.length ?  <ChatBubbleRounded  fontSize="medium" color="black" /> : (
                 <ChatBubbleOutline  fontSize="medium" color="black" />
                ) }
                <span className={`mt-0 ${activeTab ==  menuItems?.length ? menuItems.length: 0 ? 'font-semibold':''} text-md`}>Feedback</span>{" "}
              </Link>
            </li> */}
      </ul>
    </>
  );
}

export default SideMenu;
