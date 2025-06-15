import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";
import { GET } from "../utils/request";
import Header from "../components/Header";
import {
  BriefcaseIcon,
  BuildingOfficeIcon,
  ClockIcon,
  ComputerDesktopIcon,
  HomeIcon,
  UserGroupIcon,
  UserPlusIcon,
} from "@heroicons/react/24/outline";
import SideNav from "../components/Sidenav";
import LayoutContainer from "../components/LayoutContainer";
import {
  FileOpenOutlined,
  GamepadOutlined,
  PersonOutline,
  SmartToyOutlined,
} from "@mui/icons-material";
import { UseTeacherPlanContext } from "../contexts/teacher/TeacherPlanContext";

function JobLayout({ title }) {
  const { user } = useUserContext();
  const { plan, setPlan } = UseTeacherPlanContext();

  const teacherMenuItems = [
    { title: "Listings", icon: BriefcaseIcon, to: "/job/list" },
    { title: "Applications", icon: FileOpenOutlined, to: "/job/me" },
  ];
  const adminMenuItems = [
    { title: "My Jobs", icon: BriefcaseIcon, to: "/job/my" },
    { title: "Hire", icon: UserPlusIcon, to: "/job/hire" },
  ];

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
  ];
  return (
    <>
      <LayoutContainer
        className={""}
        hideSideBar={user ? false : true}
        menuItems={
          user
            ? user?.is_admin
              ? adminMenuItems
              : user?.is_teacher
              ? teacherMenuItems
              : ""
            : ""
        }
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </>
  );
}

export default JobLayout;
