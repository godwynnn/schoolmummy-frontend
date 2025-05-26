import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";
import { UseTeacherPlanContext } from "../contexts/teacher/TeacherPlanContext";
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

function TeacherLayout({ title }) {
  const { user } = useUserContext();
  const { plan, setPlan } = UseTeacherPlanContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    } else {
      if (!user.is_teacher) {
        navigate("/auth/login");
        toastMessage("error", "You cannot access the requested page");
      }
    }
  }, [user]);

  // useEffect(() => {
  //   GET({ url: "/teacher/plan" })
  //     .then((response) => {
  //       if (response.status == "success") {
  //         if (!response.plan) {
  //           navigate("/teacher/choose-plan");
  //         }
  //         setPlan(() => response.plan);
  //         // localStorage.setItem("plan", JSON.stringify(response.plan));
  //       } else if (response.error) {
  //         toastMessage("error", response.error);
  //       }
  //     })
  //     .catch((error) => {
  //       toastMessage("error", error);
  //     });
  // }, []);


  const menuItems = [
    { title: "Dashboard", icon: HomeIcon, to: "/teacher/dashboard" },
    { title: "Schools", icon: BuildingOfficeIcon, to: "/teacher/schools" },
      { title: "Game", icon: GamepadOutlined, to: "/teacher/comingsoon" },
    { title: "Community", icon: UserGroupIcon, to: "/teacher/comingsoon" },
    { title: "Attendance", icon: ClockIcon, to: "/teacher/attendance" },
    { title: "Jobs", icon: BriefcaseIcon, to: "/teacher/comingsoon" },
    { title: "AI", icon: SmartToyOutlined, to: "/teacher/comingsoon" },
  ];


  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/teacher/profile" },
  ];

  return (
    <>
    <LayoutContainer menuItems={menuItems} Header={Header} userAccountMenuItems={userAccountMenuItems} />
    </>
  );
}

export default TeacherLayout;
