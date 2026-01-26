import { CreditCard, FileSpreadsheet, UserCog2 } from "lucide-react";
import { useMemo } from "react";
import CustomVerticalTab from "../../components/CustomVerticalTab";
import Billing from "./billing/Billing";
import Payment from "./payment/Payment";
import Profile from "./profile/Profile";

export default function AccountMain() {
  /* ----------------------------- Tabs Config ----------------------------- */
  const tools = useMemo(() => {
    return [
      {
        label: "Profile",
        value: "profile",
        icon: UserCog2,
        content: <Profile />,
      },
      {
        label: "Billing",
        value: "billing",
        icon: FileSpreadsheet,
        content: <Billing />,
      },
      {
        label: "Payment",
        value: "payment",
        icon: CreditCard,
        content: <Payment />,
      },
    ];
  }, []);

  document.title = `Account - SchoolMummy`;

  return (
    <CustomVerticalTab tools={tools} title={"Account"} defaultTab={"profile"} />
  );
}
