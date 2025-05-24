import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";
import { usePlanContext } from "../contexts/PlanContext";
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
  const { plan,status, setPlan } = usePlanContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    } else {
      if (!user.is_admin) {
        navigate("/");
        toastMessage("error", "You cannot access the requested page");
      }
    }
  }, [user]);

  useEffect(() => {
    if (plan != null && !plan) {
      navigate("/account/choose-plan");
    }
  },);

  const menuItems = [
    { title: "Dashboard", icon: HomeIcon, to: "/admin/dashboard" },
    { title: "Schools", icon: BuildingOfficeIcon, to: "/admin/schools" },
    { title: "Community", icon: UserGroupIcon, to: "/admin/comingsoon" },
    { title: "Jobs", icon: BriefcaseIcon, to: "/admin/comingsoon" },
  ];

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
    { title: "Billing", icon: CreditCard, to: "/account/billing" },
  ];

  return (
    <>
      <LayoutContainer
        menuItems={menuItems}
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </>
  );
}

export default AdminLayout;
