import React, { useEffect, useState } from "react";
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
import {
  ChatOutlined,
  CreditCard,
  GamepadOutlined,
  GamepadRounded,
  Home,
  HomeOutlined,
  HomeRounded,
  PersonOutline,
  SchoolOutlined,
  SchoolRounded,
} from "@mui/icons-material";
import { UseInvoicesContext } from "../contexts/InvoicesContext";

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

  const { invoices } = UseInvoicesContext();
  const [unpaidExpiredInvoices, setUnpaidExpiredInvoices] = useState(null);

  useEffect(() => {
    if (invoices) {
      setUnpaidExpiredInvoices(() =>
        invoices.filter((invoice) => {
          return (
            new Date(invoice.expiry_date).getTime() < new Date().getTime() &&
            invoice.payment.is_paid == false
          );
        })
      );
    }
  }, [invoices]);

  useEffect(() => {
    if (unpaidExpiredInvoices) {
      if (unpaidExpiredInvoices.length) {
        navigate("/account/billing");
        toastMessage("warning", "You have overdue unpaid invoices");
      }
    }
  }, [unpaidExpiredInvoices]);
  // useEffect(() => {
  //   if (plan != null && !plan) {
  //     navigate("/upgrade");
  //   }
  // },[plan]);

  const menuItems = [
    // { title: "Home", icon1: HomeRounded,icon2:HomeOutlined,  to: "/admin" },
    {
      title: "SMS",
      icon1: SchoolRounded,
      icon2: SchoolOutlined,
      to: "/sms/admin",
    },
    {
      title: "Game",
      icon1: GamepadRounded,
      icon2: GamepadOutlined,
      to: "/games",
    },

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
