import { useOutletContext } from "react-router-dom";

import { UserPlus2 } from "lucide-react";
import Button from "../../../components/Button";
import CustomHorizontalTab from "../../../components/CustomHorizontalTab";
import { useModalContext } from "../../../contexts/ModalContext";
import SchoolNonAcademicStaffs from "../SchoolNonAcademicStaffs";
import SchoolTeachers from "../SchoolTeachers";
import InviteStaff from "./InviteStaff";

export default function SchoolStaffs() {
  const { school, getSchool } = useOutletContext();
  const { setModalStatus } = useModalContext();
  /* ---------------- Fetch Branding ---------------- */

  const tools = [
    {
      label: "Teachers",
      value: "teachers",
      content: <SchoolTeachers />,
    },
    {
      label: "Non Academic Staff",
      value: "nonacademicstaff",
      content: <SchoolNonAcademicStaffs />,
    },
  ];

  return (
    <div className="">
      <CustomHorizontalTab
        tools={tools}
        defaultTab={"teachers"}
        title={"Staff"}
        rightContent={
          <Button
            variant="ghost"
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: <InviteStaff school={school} />,
                title: "Invite Staff",
              }))
            }
            className=""
            Icon={UserPlus2}
            text={"Invite staff"}
          />
        }
      />
    </div>
  );
}
