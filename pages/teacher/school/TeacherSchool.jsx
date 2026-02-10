import {
  Book,
  Calculator,
  CalendarDays,
  File,
  FileSpreadsheet,
  MessageCircle,
  Users2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import useResizeObserver from "use-resize-observer";

import CircularLoading from "../../../components/CircularLoading";
import CustomVerticalTab from "../../../components/CustomVerticalTab";
import { submitRequest } from "../../../utils/submitRequest";
import ChatContainer from "../../sms/components/ChatContainer";
import Participants from "../components/Participants";
import TeacherAssignmentsList from "../school/assignment/TeacherAssignmentsList";
import ManageSTudentAttendance from "./attendance/ManageStudentAttendance";
import ManageLessons from "./lesson/ManageLessons";
import ManageReports from "./ManageReports";
import ManageSchoolClassTests from "./ManageSchoolClassTests";

export default function TeacherSchool() {
  const { schoolProfile, classProfile } = useOutletContext();
  const { ref: chatContianerUI, width: chatContainerUIWidth } =
    useResizeObserver();
  const [studentProfiles, setStudentProfiles] = useState(null);
  const [teacherProfiles, setTeacherProfiles] = useState([]);
  document.title = ` ${classProfile?.school_class?.name} ${
    classProfile?.campus?.name ? ` - ${classProfile?.campus?.name}` : ""
  } -
                  ${schoolProfile.school?.name} - SchoolMummy`;
  const getStudents = async () => {
    submitRequest({
      url: "/teacher/school/class/students",
      params: {
        school_id: schoolProfile.school.id,
        campus_id: classProfile.campus?.id || "",
        school_class_id: classProfile.school_class.id,
      },
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setStudentProfiles(() => res.profiles);
        }
      },
    });
  };
  const getTeachers = async () => {
    submitRequest({
      url: "/teacher/school/class/teachers",
      params: {
        school_id: schoolProfile.school.id,
        campus_id: classProfile.campus?.id || "",
        school_class_id: classProfile.school_class.id,
      },
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setTeacherProfiles(() => res.profiles);
        }
      },
    });
  };

  useEffect(() => {
    if (classProfile) {
      getStudents();
      getTeachers();
    }
  }, [classProfile]);

  const tools = useMemo(
    () => [
      {
        label: "Students",
        value: "students",
        icon: Users2,
        content: (
          <Participants
            classProfile={classProfile}
            schoolProfile={schoolProfile}
            setStudentProfiles={setStudentProfiles}
            studentProfiles={studentProfiles}
          />
        ),
      },
      {
        label: "Score Sheet",
        value: "scores",
        icon: FileSpreadsheet,
        content: <ManageReports />,
      },
      {
        label: "Attendance",
        value: "attendance",
        icon: CalendarDays,
        content: <ManageSTudentAttendance />,
      },
      {
        label: "Lesson",
        value: "Lesson",
        icon: Book,
        content: <ManageLessons />,
      },
      {
        label: "Tests",
        value: "tests",
        icon: Calculator,
        content: <ManageSchoolClassTests />,
      },
      {
        label: "Assignments",
        value: "assignment",
        icon: File,
        content: <TeacherAssignmentsList />,
      },
      {
        label: "Chat",
        value: "chat",
        icon: MessageCircle,
        content: (
          <ChatContainer
            profile={classProfile}
            isAdmin={true}
            chatUIWidth={chatContainerUIWidth}
          />
        ),
      },
    ],
    [classProfile, studentProfiles, chatContainerUIWidth],
  );
  // ===============================
  //          RENDER LOGIC
  // ===============================
  if (classProfile === null) {
    return <CircularLoading />;
  }

  // Means: no matching class, no auto-select possible
  if (classProfile === "") {
    return (
      <div className="p-8 text-center">
        <p className="text-sm text-gray-600">
          Select a class under this school.
        </p>
      </div>
    );
  }

  /* ----------------------------- URL Sync ----------------------------- */
  return (
    <CustomVerticalTab
      defaultTab={"students"}
      title={`${classProfile?.school_class?.name} ${
        classProfile?.school?.name ? ` - ${classProfile?.school?.name}` : ""
      } ${classProfile?.campus?.name ? ` - ${classProfile?.campus?.name}` : ""}`}
      tools={tools}
    />
  );
}
