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
  CreditCardOutlined,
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
import { menuItems } from "../utils/menuItems";
import Header from "../components/Header";

function ClassroomLayout() {
  const { user } = useUserContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    }
  }, [user]);

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
    { title: "Billing", icon: CreditCardOutlined, to: "/account/billing" },
  ];
  return (
    <>
          <TeacherProfilesContextProvider>
            <ClassRoomLayoutContainer
              menuItems={menuItems('main')}
              Header={Header}
              userAccountMenuItems={userAccountMenuItems}
            />
          </TeacherProfilesContextProvider>
    </>
  );
}

export default ClassroomLayout;
