import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";
import { GET } from "../utils/request";
import Header from "../components/teacher/Header";
import {
  BriefcaseIcon,
  BuildingOfficeIcon,
  ClockIcon,
  ComputerDesktopIcon,
  HomeIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import SideNav from "../components/Sidenav";
import LayoutContainer from "../components/LayoutContainer";
import { GamepadOutlined, PersonOutline, SmartToyOutlined } from "@mui/icons-material";
import { UseTeacherPlanContext } from "../contexts/teacher/TeacherPlanContext";

function JobLayout({ title }) {
  const { user } = useUserContext();
  const { plan, setPlan } = UseTeacherPlanContext()
  const navigate = useNavigate();

  const menuItems = [
    { title: "Dashboard", icon: HomeIcon, to: "/teacher/dashboard" },
    { title: "Schools", icon: BuildingOfficeIcon, to: "/teacher/schools" },
      { title: "Game", icon: GamepadOutlined, to: "/games" },
    { title: "Community", icon: UserGroupIcon, to: "/teacher/comingsoon" },
    { title: "Attendance", icon: ClockIcon, to: "/teacher/attendance" },
    { title: "Jobs", icon: BriefcaseIcon, to: "/teacher/job" },
    { title: "AI", icon: SmartToyOutlined, to: "/teacher/comingsoon" },
  ];


  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/teacher/profile" },
  ];
console.log(user)
  return (
    <>
    <LayoutContainer className={''} hideSideBar={user?false:true} menuItems={menuItems} Header={Header} userAccountMenuItems={userAccountMenuItems} />
    </>
  );
}

export default JobLayout;
