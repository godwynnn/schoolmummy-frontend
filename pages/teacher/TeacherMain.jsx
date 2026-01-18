import {
  ChartColumn,
  School2,
  Users2
} from "lucide-react";
import { useMemo } from "react";
import CustomVerticalTab from "../../components/CustomVerticalTab";
import Classrooms from "./classroom/Classrooms";
import Dashboard from "./Dashboard";
import Schools from "./school/Schools";

export default function TeacherMain() {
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
      {
        label: "Classrooms",
        value: "classrooms",
        icon: Users2,
        content: <Classrooms />,
      },
    ],
    []
  );


  document.title = `Teacher Workspace - SchoolMummy`;

  return (
   <CustomVerticalTab tools={tools} title={"Teacher Workspace"} defaultTab={'overview'} />

  );
}
