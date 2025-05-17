import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";
import { UseAdminPlanContext } from "../contexts/admin/AdminPlanContext";
import { GET } from "../utils/request";
import Header from "../components/admin/Header";
import LayoutContainer from "../components/LayoutContainer";
import {
  BriefcaseIcon,
  BuildingOfficeIcon,
  HomeIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { CreditCard, PersonOutline } from "@mui/icons-material";

function AdminLayout({ title }) {
  const { user } = useUserContext();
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
          console.log(response.plan)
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
    { title: "Community", icon: UserGroupIcon, to: "/admin/comingsoon" },
    { title: "Jobs", icon: BriefcaseIcon, to: "/admin/comingsoon" },
  ]

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/admin/profile" },
    { title: "Billing", icon: CreditCard, to: "/admin/profile/billing" },
  ];

  return (
    <>
      <LayoutContainer menuItems={menuItems} Header={Header} userAccountMenuItems={userAccountMenuItems}/>
    </>
  );
}

export default AdminLayout;
