import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";
import Header from "../components/teacher/Header";
import {
  BriefcaseIcon,
  ClockIcon,
  HomeIcon,
} from "@heroicons/react/24/outline";
import LayoutContainer from "../components/LayoutContainer";
import {
  ChatOutlined,
  GamepadOutlined,
  PersonOutline,
  SchoolOutlined,
  ScoreOutlined,
  SmartToyOutlined,
  VideoCallOutlined,
} from "@mui/icons-material";

function TeacherLayout({ title }) {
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
    { title: "SMS", icon: SchoolOutlined, to: "/sms/teacher/schools" },
    { title: "Game", icon: GamepadOutlined, to: "/games" },
    { title: "Community", icon: ChatOutlined, to: "/community" },
    { title: "Attendance", icon: ClockIcon, to: "/sms/teacher/attendance" },
    { title: "Jobs", icon: BriefcaseIcon, to: "/job/list" },
    { title: "E-Classroom", icon: VideoCallOutlined, to: "/sms/teacher/e-classrooms" },
    { title: "CBT", icon: ScoreOutlined, to: "/sms/teacher/comingsoon" },
    { title: "AI", icon: SmartToyOutlined, to: "/sms/teacher/comingsoon" },
  ];

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
  ];

  return (
    <>
      <LayoutContainer
        className={""}
        menuItems={menuItems}
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </>
  );
}

export default TeacherLayout;
