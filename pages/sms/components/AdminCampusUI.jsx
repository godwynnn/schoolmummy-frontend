import { Settings, Users2 } from "lucide-react";
import { useMemo } from "react";
import CustomVerticalTab from "../../../components/CustomVerticalTab";
import CampusTools from "./CampusTools";
import Students from "./Students";
import Teachers from "./Teachers";

function AdminCampusUI({ campus, school, teacherCampusProfile }) {
  const tools = useMemo(
    () => [
      {
        label: "Students",
        value: "students",
        icon: Users2,
        content: (
          <Students
            school={school}
            campus={campus}
            students={campus?.students}
          />
        ),
      },
      {
        label: "Teachers",
        value: "teachers",
        icon: Users2,
        content: (
          <Teachers
            campus={campus}
            school={school}
            teachers={campus?.teachers}
          />
        ),
      },
      {
        label: "Manage",
        value: "manage",
        icon: Settings,
        content: <CampusTools campus={campus} school={school} />,
      },
    ],
    [campus, school],
  );

  return (
    <CustomVerticalTab
      tools={tools}
      defaultTab={"students"}
      title={`${school?.name} / ${campus?.name}`}
    />
  );
}

export default AdminCampusUI;
