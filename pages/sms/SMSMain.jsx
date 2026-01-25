import { ChartColumn, School2 } from "lucide-react";
import { useMemo } from "react";
import CustomVerticalTab from "../../components/CustomVerticalTab";
import Dashboard from "./Dashboard";
import Schools from "./Schools";

export default function SMSMain() {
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
        label: "Schools",
        value: "schools",
        icon: School2,
        content: <Schools />,
      },
    ],
    []
  );

  document.title = `School Management - SchoolMummy`;


 return (
   <CustomVerticalTab tools={tools} title={"School Management"} defaultTab={'overview'} />
  );

}
