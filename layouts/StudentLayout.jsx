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
import { ResultsContextProvider } from "../contexts/student/ResultsContext";
import LayoutContainer from "../components/LayoutContainer";
import { AssessmentOutlined, CastForEducationOutlined, PersonOutline, SmartToyOutlined } from "@mui/icons-material";

function StudentLayout() {
  const { user } = useUserContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    }
  }, [user]);
  const menuItems = [
    { title: "Dashboard", icon: HomeIcon, to: "/student/dashboard" },
    { title: "Results", icon: AssessmentOutlined, to: "/student/results" },
    { title: "CBT", icon: ComputerDesktopIcon, to: "/student/comingsoon" },
    { title: "Community", icon: UserGroupIcon, to: "/student/comingsoon" },
    { title: "E-Classroom", icon: CastForEducationOutlined, to: "/student/comingsoon" },
    { title: "AI", icon: SmartToyOutlined, to: "/student/comingsoon" },
  ]


  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/student/profile" },
  ];
  return (
    <>
      <SchoolsContextProvider>
        <ResultsContextProvider>
        <LayoutContainer menuItems={menuItems} Header={Header} userAccountMenuItems={userAccountMenuItems} /> 
        </ResultsContextProvider>
      </SchoolsContextProvider>
    </>
  );
}

export default StudentLayout;
