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
  PersonOutline,
} from "@mui/icons-material";
import { UseInvoicesContext } from "../contexts/InvoicesContext";
import { menuItems } from "../utils/menuItems";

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


  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
    { title: "Billing", icon: CreditCard, to: "/account/billing" },
  ];

  return (
    <>
      <LayoutContainer
        menuItems={menuItems('main')}
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </>
  );
}

export default MainLayout;
