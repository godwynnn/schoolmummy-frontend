import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import LayoutContainer from "../components/LayoutContainer";
import Header from "../components/Header";
import { PersonOutline } from "@mui/icons-material";

function AllUserLayout() {
  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
  ];
  return (
    <div className={`flex justify-center`}>
      <div className="lg:w-[1000px] w-full ">
          <>
            <LayoutContainer
              className={""}
              hideSideBar
              
              Header={Header}
              userAccountMenuItems={userAccountMenuItems}
            />
          </>
      </div>
    </div>
  );
}

export default AllUserLayout;
