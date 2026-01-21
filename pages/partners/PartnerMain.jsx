import {
  ArrowRightSquareIcon,
  ChartColumn,
  PlusSquareIcon,
  UserPlus2,
} from "lucide-react";
import { useMemo } from "react";
import CustomVerticalTab from "../../components/CustomVerticalTab";
import Commissions from "./Commissions";
import Dashboard from "./Dashboard";
import Payouts from "./Payouts";
import Referrals from "./Referrals";

export default function PartnerMain() {
  /* ----------------------------- Tabs Config ----------------------------- */
  const tools = useMemo(
    () => [
      {
        label: "Overview",
        value: "overview",
        icon: ChartColumn,
        content: <Dashboard />,
      },
      {
        label: "Referrals",
        value: "referrals",
        icon: UserPlus2,
        content: <Referrals />,
      },
      {
        label: "Commisions",
        value: "commissions",
        icon: PlusSquareIcon,
        content: <Commissions />,
      },
      {
        label: "Payouts",
        value: "payouts",
        icon: ArrowRightSquareIcon,
        content: <Payouts />,
      },
    ],
    [],
  );

  document.title = `Partner's Hub - SchoolMummy`;

  return (
    <CustomVerticalTab
      tools={tools}
      title={"Partner's Hub"}
      defaultTab={"overview"}
    />
  );
}
