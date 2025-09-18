import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";
import { usePlanContext } from "../contexts/PlanContext";
import Header from "../components/Header";
import LayoutContainer from "../components/LayoutContainer";
import {
  CreditCard,
  GamepadOutlined,
  GamepadRounded,
  PersonOutline,
  SchoolOutlined,
  SchoolRounded,
  ChatOutlined,
  ScoreOutlined,
  SmartToyOutlined,
  VideoCallOutlined,
  AccessTimeOutlined,
  ChatRounded,
  VideoCallRounded,
  ScoreRounded,
  SmartToyRounded,
  AccessTimeRounded,
  EmojiEventsOutlined,
  EmojiEventsRounded,
  WorkOutline,
  WorkRounded,
  BusinessOutlined,
  BusinessRounded,
  ChatBubbleOutline,
  ChatBubbleRounded,
  DashboardOutlined,
  DashboardRounded,
} from "@mui/icons-material";
import { UseInvoicesContext } from "../contexts/InvoicesContext";

function MainLayout({ title }) {
  const { user } = useUserContext();
  const { plan, setPlan } = usePlanContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (user.is_student) {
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
    { title: "Dashboard", icon1: DashboardOutlined,icon2:DashboardRounded,  to: "/dashboard" },
    {
      title: "Schools",
      icon1: BusinessOutlined,
      icon2: BusinessRounded,
      to: "/schools",
    },

    {
      title: "Attendance",
      icon: AccessTimeOutlined,
      icon2: AccessTimeRounded,
      to: "/schools/attendance",
    },
    {
      title: "Community",
      icon1: ChatOutlined,
      icon2: ChatRounded,
      to: "/community",
    },
    { title: "Jobs", icon: WorkOutline,icon2:WorkRounded, to: "/job/my" },
    //  { title: "Dashboard", icon: HomeIcon, to: "/dashboard" },
    // { title: "SMS", icon: SchoolOutlined, to: "/schools" },
    {
      title: "E-Classroom",
      icon1: VideoCallOutlined,
      icon2: VideoCallRounded,
      to: "/schools/e-classrooms",
    },
    {
      title: "CBT",
      icon1: ScoreOutlined,
      icon2: ScoreRounded,
      to: "/comingsoon",
    },
    {
      title: "Game",
      icon1: GamepadRounded,
      icon2: GamepadOutlined,
      to: "/games",
    },
    {
      title: "Competitions",
      icon1: EmojiEventsOutlined,
      icon2: EmojiEventsRounded,
      to: "/competition",
    },
    {
      title: "AI",
      icon1: SmartToyOutlined,
      icon2: SmartToyRounded,
      to: "/comingsoon",
    },
    {
      title: "Feedback",
      icon1: ChatBubbleOutline,
      icon2: ChatBubbleRounded,
      to: "/feedback",
    },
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

export default MainLayout;
