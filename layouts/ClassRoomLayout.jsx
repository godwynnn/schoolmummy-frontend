import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import { SchoolsContextProvider } from "../contexts/student/SchoolsContext";
import Header from "../components/student/Header";
import {
  ComputerDesktopIcon,
  HomeIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import {
  AssessmentOutlined,
  CastForEducationOutlined,
  GamepadOutlined,
  PersonOutline,
  SmartToyOutlined,
} from "@mui/icons-material";
import { ReportsContextProvider } from "../contexts/student/ReportContext";
import ClassRoomLayoutContainer from "../components/ClassRoomContainerContainer";
import { StudentProfileContextProvider } from "../contexts/student/StudentContext";

function ClassRoomLayout() {
  const { user } = useUserContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    }
  }, [user]);
  const menuItems = [
    { title: "Dashboard", icon: HomeIcon, to: "/student/dashboard" },
    { title: "Reports", icon: AssessmentOutlined, to: "/student/reports" },
    { title: "Game", icon: GamepadOutlined, to: "/games" },
    {
      title: "E-Classroom",
      icon: CastForEducationOutlined,
      to: "/student/classroom",
    },
    { title: "Community", icon: UserGroupIcon, to: "/community" },
    { title: "CBT", icon: ComputerDesktopIcon, to: "/student/comingsoon" },
    { title: "AI", icon: SmartToyOutlined, to: "/student/comingsoon" },
  ];

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/student/profile" },
  ];
  return (
    <>
      <SchoolsContextProvider>
        <ReportsContextProvider>
          <StudentProfileContextProvider>
          <ClassRoomLayoutContainer
            menuItems={menuItems}
            Header={Header}
            userAccountMenuItems={userAccountMenuItems}
          />
          </StudentProfileContextProvider>
        </ReportsContextProvider>
      </SchoolsContextProvider>
    </>
  );
}

export default ClassRoomLayout;
