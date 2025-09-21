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
import { menuItems } from "../utils/menuItems";

function TeacherLayout({ title }) {
  const { user } = useUserContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (!user.is_teacher) {
      navigate("/auth/login");
      toastMessage("error", "You cannot access the requested page");
    }
  }, [user]);



  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
  ];

  return (
    <>
      <LayoutContainer
        className={""}
        menuItems={menuItems('main')}
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </>
  );
}

export default TeacherLayout;
