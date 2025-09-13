import "react-toastify/dist/ReactToastify.css";
import Header from "../components/Header";
import LayoutContainer from "../components/LayoutContainer";
import {
  CreditCard,
  DiamondOutlined,
  PersonOutline,
} from "@mui/icons-material";
import { useUserContext } from "../contexts/UserContext";
import { useEffect } from "react";

function AccountLayout() {
  const { user } = useUserContext();
  const menuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
  ];

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/account/profile" },
  ];

  useEffect(() => {
    if (user) {
      if (!user.is_student && !user.is_teacher) {
        if (!menuItems.find((item) => item.title.toLowerCase() == "billing")) {
          menuItems.push({
            title: "Billing",
            icon: CreditCard,
            to: "/account/billing",
          });
        }
        if (!menuItems.find((item) => item.title.toLowerCase() == "plan")) {
          menuItems.push({
            title: "Plan",
            icon: DiamondOutlined,
            to: "/account/choose-plan",
          });
        }

        userAccountMenuItems.push({
          title: "Billing",
          icon: CreditCard,
          to: "/account/billing",
        });
      }
    }
  }, [user]);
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

export default AccountLayout;
