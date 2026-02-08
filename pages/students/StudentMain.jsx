import {
  BookOpen,
  Calculator,
  ChartColumn,
  FileBarChart2,
  Plus,
  School2,
  Users2,
} from "lucide-react";
import { useMemo } from "react";
import Button from "../../components/Button";
import CustomVerticalTab from "../../components/CustomVerticalTab";
import { useModalContext } from "../../contexts/ModalContext";
import Classrooms from "./classroom/Classrooms";
import Dashboard from "./Dashboard";
import Mock from "./mock/Mock";
import Reports from "./Reports";
import CreateRevision from "./Revision/components/CreateRevision";
import Revisions from "./Revision/Revisions";
import Schools from "./school/Schools";

export default function StudentMain() {
  const { setModalStatus } = useModalContext();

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
        label: "Mock Tests",
        value: "mock",
        icon: Calculator,
        content: <Mock />,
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

      {
        label: "Reports",
        value: "reports",
        icon: FileBarChart2,
        content: <Reports />,
      },

      {
        label: "Revision",
        value: "Revision",
        icon: BookOpen,
        rightContent: (
          <Button
            text={"Ask a question"}
            Icon={Plus}
            onClick={() => {
              setModalStatus({
                isOpen: true,
                content: <CreateRevision />,
                title: "New Revision",
              });
            }}
          />
        ),
        content: <Revisions />,
      },
    ],
    [],
  );

  document.title = `Student area - SchoolMummy`;

  return (
    <CustomVerticalTab
      tools={tools}
      title={"Student Area"}
      defaultTab={"overview"}
    />
  );
}
