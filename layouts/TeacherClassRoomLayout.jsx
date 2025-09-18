import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import {
  BuildingOfficeIcon,
  ComputerDesktopIcon,
  HomeIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import {
  AssessmentOutlined,
  CastForEducationOutlined,
  ChatBubbleOutline,
  GamepadOutlined,
  PersonOutline,
  ScoreOutlined,
  SmartToyOutlined,
  TaskOutlined,
  Timer10SelectOutlined,
  VideoCallOutlined,
} from "@mui/icons-material";
import ClassRoomLayoutContainer from "../components/ClassRoomContainerContainer";
import { TeacherProfilesContextProvider } from "../contexts/teacher/TeacherProfiles";

function TeacherClassRoomLayout() {
  const { user } = useUserContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    }
  }, [user]);
  const menuItems = [
        { title: "Dashboard", icon: HomeIcon, to: "/dashboard" },
        { title: "SMS", icon: BuildingOfficeIcon, to: "/schools" },
        { title: "Game", icon: GamepadOutlined, to: "/games" },
        { title: "Community", icon: ChatBubbleOutline, to: "/community" },
        { title: "Attendance", icon: Timer10SelectOutlined, to: "/attendance" },
        { title: "Jobs", icon: TaskOutlined, to: "/job/list" },
        { title: "E-Classroom", icon: VideoCallOutlined, to: "/classrooms" },
        { title: "CBT", icon: ScoreOutlined, to: "/comingsoon" },
        { title: "AI", icon: SmartToyOutlined, to: "/comingsoon" },
  ];
  return (
    <>
          <TeacherProfilesContextProvider>
            <ClassRoomLayoutContainer
              menuItems={menuItems}
              // Header={Header}
              // userAccountMenuItems={userAccountMenuItems}
            />
          </TeacherProfilesContextProvider>
    </>
  );
}

export default TeacherClassRoomLayout;
