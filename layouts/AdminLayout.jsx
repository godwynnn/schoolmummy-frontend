import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { UseUserContext } from "../contexts/UserContext";
import SideNav from "../components/admin/Sidenav";
import toastMessage from "../utils/toast";
import useResizeObserver from "use-resize-observer";
import { UseAdminPlanContext } from "../contexts/admin/AdminPlanContext";
import { GET } from "../utils/request";
import Header from "../components/admin/Header";
import LayoutContainer from "../components/LayoutContainer";
import { BuildingOfficeIcon, ComputerDesktopIcon, HomeIcon, TableCellsIcon } from "@heroicons/react/24/outline";

function AdminLayout({ title }) {
  const { user } = UseUserContext();
  const { plan, setPlan } = UseAdminPlanContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    } else {
      if (!user.is_admin) {
        navigate("/auth/login");
        toastMessage("error", "You cannot access the requested page");
      }
    }
  }, [user]);

  useEffect(() => {
    GET({ url: "/admin/plan" })
      .then((response) => {
        if (response.status == "success") {
          if (!response.plan) {
            navigate("/admin/choose-plan");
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
    { title: "Dashboard", icon: HomeIcon, to: "/admin/dashboard" },
    { title: "Schools", icon: BuildingOfficeIcon, to: "/admin/schools" },
    { title: "CBT", icon: ComputerDesktopIcon, to: "/admin/comingsoon" },
    { title: "E-Class", icon: HomeIcon, to: "/admin/comingsoon" },
  ];
  return (
    <>
      <LayoutContainer menuItems={menuItems} Header={Header} />
    </>
  );
}

export default AdminLayout;
