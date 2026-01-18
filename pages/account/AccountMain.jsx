import { CreditCard, UserCog2 } from "lucide-react";
import { useMemo } from "react";
import CustomVerticalTab from "../../components/CustomVerticalTab";
import Billing from "./billing/Billing";
import Profile from "./profile/Profile";

export default function AccountMain() {
  /* ----------------------------- Tabs Config ----------------------------- */
  const tools = useMemo(
    () => [
      {
        label: "Profile",
        value: "profile",
        icon: UserCog2,
        content: <Profile />,
      },
      {
        label: "Billing",
        value: "billing",
        icon: CreditCard,
        content: <Billing />,
      },
    ],
    []
  );


  document.title = `Account - SchoolMummy`;

  return (
   <CustomVerticalTab tools={tools} title={"Account"} defaultTab={'profile'} />

  );
}
