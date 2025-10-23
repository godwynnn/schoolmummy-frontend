import {
  CreditCard,
  PersonOutline
} from "@mui/icons-material";
import "react-toastify/dist/ReactToastify.css";
import Header from "../components/Header";
import LayoutContainer from "../components/LayoutContainer";
import { useUserContext } from "../contexts/UserContext";

export default function PaymentLayout() {
  const { user } = useUserContext();
  const menuItems = [
   {
            title: "Billing",
            icon: CreditCard,
            to: "/account/billing",
          }
  ];

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
  ];


  return (
    <>
      <LayoutContainer
        className={"p-5"}
        menuItems={menuItems}
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </>
  );
}