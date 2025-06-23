import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";
import { usePlanContext } from "../contexts/PlanContext";
import { GET } from "../utils/request";
import Header from "../components/Header";
import LayoutContainer from "../components/LayoutContainer";
import {
  BriefcaseIcon,
  BuildingOfficeIcon,
  HomeIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { ChatOutlined, CreditCard, GamepadOutlined, PersonOutline, SchoolOutlined } from "@mui/icons-material";

function AdminLayout({ title }) {
  const { user } = useUserContext();
  const { plan, setPlan } = usePlanContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user.is_admin) {
      navigate("/");
      toastMessage("error", "You cannot access the requested page");
    }
  }, [user]);

  // useEffect(() => {
  //   if (plan != null && !plan) {
  //     navigate("/upgrade");
  //   }
  // },[plan]);

  const menuItems = [
    { title: "Dashboard", icon: HomeIcon, to: "/sms/admin/dashboard" },
    { title: "SMS", icon: SchoolOutlined, to: "/sms/admin/schools" },
      { title: "Game", icon: GamepadOutlined, to: "/games" },

    { title: "Community", icon: ChatOutlined, to: "/community" },
    { title: "Jobs", icon: BriefcaseIcon, to: "/job/my" },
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
