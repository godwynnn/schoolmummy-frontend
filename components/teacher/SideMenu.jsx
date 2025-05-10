import { BuildingStorefrontIcon } from "@heroicons/react/20/solid";
import {
  BuildingOfficeIcon,
  ClipboardDocumentListIcon,
  DocumentIcon,
  HomeIcon,
  TableCellsIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import {
  ComputerRounded,
  School,
  SchoolOutlined,
  SchoolRounded,
} from "@mui/icons-material";
import React, { useState } from "react";
import { Link } from "react-router-dom";

function SideMenu({ menuItems }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      <ul className="flex-col gap-5 flex p-0  w-max">
        {menuItems.map((item,index) => (
          <li className="">
            <Link
              onClick={() => setActiveTab(() => index)}
              to={item.to}
              className={`flex-col flex justify-items-center items-center hover:bg-teal-100 ${
                activeTab == index ? "bg-teal-100" : ""
              } rounded-2xl p-2 px-3`}
             
            >
              <item.icon width={20} color="black" />
              <span className="text-xs mt-1">{item.title}</span>{" "}
            </Link>
          </li>
        ))}

        <li className="">
          <Link
            className="flex-col flex justify-items-center items-center hover:bg-orange-100 rounded-2xl p-3"
            to={"/comingsoon"}
          >
            <img src="/images/gemini.PNG" className="w-15" alt="" />
            <span className="text-sm">AI</span>{" "}
          </Link>
        </li>
      </ul>{" "}
    </>
  );
}

export default SideMenu;
