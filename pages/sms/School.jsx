import {
  Badge,
  Building2,
  CalendarDays,
  ChartColumn,
  FileQuestion,
  Footprints,
  GitBranch,
  GraduationCap,
  History,
  IdCard,
  NotebookText,
  Palette,
  School2,
  Settings,
  UserCheck2,
  UserCircle2,
} from "lucide-react";
import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";

import { MessageCircleReply } from "lucide-react";
import CustomVerticalTab from "../../components/CustomVerticalTab";
import { AcademicCycleManager } from "./AcademicCycleManager";
import AdmissionRequests from "./AdmissionRequests";
import Branding from "./Branding";
import Campuses from "./Campuses";
import Classes from "./Classes";
import ManageDepartments from "./ManageDepartments";
import ManageFaculties from "./ManageFaculties";
import ManageSchoolAttendance from "./ManageSchoolAttendance";
import ParentChildRequests from "./ParentChildRequests";
import SchoolIdCards from "./SchoolIdCards";
import SchoolOverview from "./SchoolOverview";
import SchoolSettings from "./SchoolSettings";
import SchoolStudents from "./SchoolStudents";
import { SessionsManager } from "./SessionsManager";
import { Subjects } from "./Subjects";
import { TestTypes } from "./TestTypes";
import SchoolStaffs from "./components/SchoolStaffs";

function School() {
  const { school, getSchool } = useOutletContext();
  /* ----------------------------- Tabs Config ----------------------------- */
  const tools = useMemo(
    () => [
      {
        label: "Overview",
        value: "overview",
        icon: ChartColumn,
        content: <SchoolOverview school={school} getSchool={getSchool} />,
      },
      {
        label: "Students",
        value: "students",
        icon: UserCircle2,
        content: <SchoolStudents />,
      },
      {
        label: "Staff",
        value: "staff",
        icon: UserCheck2,
        removePadding: true,
        content: <SchoolStaffs />,
      },
      {
        label: "Attendance",
        value: "attendance",
        icon: Footprints,
        content: <ManageSchoolAttendance />,
      },
      {
        label: school?.academic_class_name || "Classes",
        value: "classes",
        icon: School2,
        content: <Classes />,
      },
      {
        label: "Faculties",
        value: "faculties",
        icon: GraduationCap,
        content: <ManageFaculties />,
      },
      {
        label: "Departments",
        value: "departments",
        icon: GitBranch,
        content: <ManageDepartments />,
      },
      {
        label: "Admissions",
        value: "admissions",
        icon: Badge,
        content: <AdmissionRequests school={school} />,
      },
      {
        label: "Parents Request",
        value: "parents_request",
        icon: MessageCircleReply,
        content: <ParentChildRequests school={school} />,
      },
      {
        label: "Subjects",
        value: "subjects",
        icon: NotebookText,
        content: <Subjects />,
      },
      {
        label: "Sessions",
        value: "sessions",
        icon: CalendarDays,
        content: <SessionsManager />,
      },
      {
        label: "Academic Cycles",
        value: "cycles",
        icon: History,
        content: <AcademicCycleManager />,
      },
      {
        label: "Campuses",
        value: "campuses",
        icon: Building2,
        content: <Campuses />,
      },
      {
        label: "Test Types",
        value: "test_types",
        icon: FileQuestion,
        content: <TestTypes />,
      },
      {
        label: "ID Cards",
        value: "id_cards",
        icon: IdCard,
        removePadding: true,

        content: <SchoolIdCards />,
      },
      {
        label: "Branding",
        value: "branding",
        icon: Palette,
        removePadding: true,
        content: <Branding />,
      },
      {
        label: "Settings",
        value: "settings",
        icon: Settings,
        removePadding: true,
        content: <SchoolSettings />,
      },
    ],
    [school],
  );

  document.title = `${school?.name || ""} - SchoolMummy`;

  return (
    <CustomVerticalTab
      tools={tools}
      title={school.name}
      defaultTab={"overview"}
    />
  );
}

export default School;
