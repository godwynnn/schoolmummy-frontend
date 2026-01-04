import { CreditCardIcon, DiamondPlus, User2 } from "lucide-react";
import "react-toastify/dist/ReactToastify.css";
import Header from "../components/Header";
import LayoutContainer from "../components/LayoutContainer";
import { useUserContext } from "../contexts/UserContext";

function AccountLayout() {
  const { user } = useUserContext();
  const menuItems = [
    { title: "Profile", icon: User2, to: "/account/profile" },
    {
      title: "Billing",
      icon: CreditCardIcon,
      to: "/account/billing",
    },
    {
      title: "Upgrade",
      icon: DiamondPlus,
      to: "/account/choose-plan",
    },
  ];

  const userAccountMenuItems = [
  {
          title: "Billing",
          icon: CreditCardIcon,
          to: "/account/billing",
        },  { title: "Profile", icon: User2, to: "/account/profile" }, 
  ];

  return (
    <>
      <LayoutContainer
        className={"p-5"}
        menuItems={menuItems}
        menuHeader={'Account'}
        Header={Header}
        userAccountMenuItems={userAccountMenuItems}
      />
    </>
  );
}

export default AccountLayout;
