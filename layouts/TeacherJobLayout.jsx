import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";
import Header from "../components/teacher/Header";
import {
  BriefcaseIcon,
  BuildingOfficeIcon,
  ClockIcon,
  HomeIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import LayoutContainer from "../components/LayoutContainer";
import { GamepadOutlined, PersonOutline, SmartToyOutlined } from "@mui/icons-material";

function TeacherJobLayoutWrapper({ title }) {
  const { user } = useUserContext();
  const navigate = useNavigate();
  useEffect(() => {
      if (!user.is_teacher) {
        navigate("/auth/login");
        toastMessage("error", "You cannot access the requested page");
    }
  }, [user]);

  const menuItems = [
    { title: "Dashboard", icon: HomeIcon, to: "/sms/teacher/dashboard" },
    { title: "Schools", icon: BuildingOfficeIcon, to: "/sms/teacher/schools" },
      { title: "Game", icon: GamepadOutlined, to: "/games" },
    { title: "Community", icon: UserGroupIcon, to: "/sms/teacher/comingsoon" },
    { title: "Attendance", icon: ClockIcon, to: "/sms/teacher/attendance" },
    { title: "Jobs", icon: BriefcaseIcon, to: "/sms/teacher/job" },
    { title: "AI", icon: SmartToyOutlined, to: "/sms/teacher/comingsoon" },
  ];


  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/sms/teacher/profile" },
  ];

  return (
    <>
    <LayoutContainer className={''} menuItems={menuItems} Header={Header} userAccountMenuItems={userAccountMenuItems} />
    </>
  );
}

export default TeacherJobLayoutWrapper;
