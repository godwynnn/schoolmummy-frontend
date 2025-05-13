import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { UseUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";
import useResizeObserver from "use-resize-observer";
import { UseTeacherPlanContext } from "../contexts/teacher/TeacherPlanContext";
import { GET } from "../utils/request";
import Header from "../components/teacher/Header";
import {
  BuildingOfficeIcon,
  ComputerDesktopIcon,
  HomeIcon,
} from "@heroicons/react/24/outline";
import SideNav from "../components/Sidenav";
import LayoutContainer from "../components/LayoutContainer";

function TeacherLayout({ title }) {
  const { user } = UseUserContext();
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

  useEffect(() => {
    GET({ url: "/teacher/plan" })
      .then((response) => {
        if (response.status == "success") {
          if (!response.plan) {
            navigate("/teacher/choose-plan");
          }
          setPlan(() => response.plan);
          // localStorage.setItem("plan", JSON.stringify(response.plan));
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);


  const menuItems = [
    { title: "Dashboard", icon: HomeIcon, to: "/teacher/dashboard" },
    { title: "Schools", icon: BuildingOfficeIcon, to: "/teacher/schools" },
    { title: "CBT", icon: ComputerDesktopIcon, to: "/teacher/comingsoon" },
    { title: "E-Class", icon: HomeIcon, to: "/teacher/comingsoon" },
  ];
  return (
    <>
    <LayoutContainer menuItems={menuItems} Header={Header} />
    </>
  );
}

export default TeacherLayout;
