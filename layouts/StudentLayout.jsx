import {
  CreditCard,
  PersonOutline,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import Header from "../components/Header";
import LayoutContainer from "../components/LayoutContainer";
import { UseInvoicesContext } from "../contexts/InvoicesContext";
import { usePlanContext } from "../contexts/PlanContext";
import { useUserContext } from "../contexts/UserContext";
import { menuItems } from "../utils/menuItems";
import toastMessage from "../utils/toast";

export default function StudentLayout({ rightSidebarComponent }) {
  const { user } = useUserContext();
  const { plan, setPlan } = usePlanContext();
  const navigate = useNavigate();

  // useEffect(() => {
  //   if (user.is_student) {
  //     navigate("/");
  //     toastMessage("error", "You cannot access the requested page");
  //   }
  // }, [user]);

  const { invoices } = UseInvoicesContext();
  const [unpaidExpiredInvoices, setUnpaidExpiredInvoices] = useState(null);

  useEffect(() => {
    if (invoices) {
      setUnpaidExpiredInvoices(() =>
        invoices.filter((invoice) => {
          return (
            new Date(invoice.expiry_date).getTime() < new Date().getTime() &&
            invoice.payment?.is_paid == false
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

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
    { title: "Billing", icon: CreditCard, to: "/account/billing" },
  ];

  return (
    <>
      <LayoutContainer
        menuItems={menuItems('student')}
        rightSidebarComponent = {rightSidebarComponent}
        menuHeader={'Student Workspace'}
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </>
  );
}
