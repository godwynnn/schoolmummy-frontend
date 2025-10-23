import {
  CreditCard,
  PersonOutline
} from "@mui/icons-material";
import { PenBox } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import AIUIContainer from "../components/AIUIContainer";
import Header from "../components/Header";
import { UseInvoicesContext } from "../contexts/InvoicesContext";
import { usePlanContext } from "../contexts/PlanContext";
import { useUserContext } from "../contexts/UserContext";
import toastMessage from "../utils/toast";

export default function AILayout({ title }) {
  const { user } = useUserContext();
  const { plan, setPlan } = usePlanContext();
  const navigate = useNavigate();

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


  const menuItems = [
        { title: "New Chat", icon: PenBox, to: "/ai" },
      ]


  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
    { title: "Billing", icon: CreditCard, to: "/account/billing" },
  ];

  return (
    <>
      <AIUIContainer
        menuItems={menuItems}
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </>
  );
}
