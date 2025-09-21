import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import {SchoolProfilesContextProvider } from "../contexts/student/SchoolsContext";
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
import { menuItems } from "../utils/menuItems";

function StudentClassroomLayout() {
  const { user } = useUserContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    }
  }, [user]);
   const userAccountMenuItems = [
      { title: "Profile", icon: PersonOutline, to: "/student/profile" },
    ];
  return (
    <>
      <SchoolProfilesContextProvider>
        <ReportsContextProvider>
          <StudentProfileContextProvider>
          <ClassRoomLayoutContainer
            menuItems={menuItems('student')}
            Header={Header}
            userAccountMenuItems={userAccountMenuItems}
          />
          </StudentProfileContextProvider>
        </ReportsContextProvider>
      </SchoolProfilesContextProvider>
    </>
  );
}

export default StudentClassroomLayout;
