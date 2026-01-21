import { ChartColumn, FileSpreadsheet, Info } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useOutletContext, useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import CustomVerticalTab from "../../components/CustomVerticalTab";
import NotFound from "../../components/NotFound";
import { submitRequest } from "../../utils/submitRequest";
import AIReview from "./components/AIReview";
import StudentProfile from "./components/StudentProfile";
import StudentReports from "./components/StudentReports";

function Student() {
  const { school, setSchool } = useOutletContext();
  const [studentProfile, setStudentProfile] = useState(null);
  const [reports, setReports] = useState(null);
  const [campus, setCampus] = useState(false);

  const params = useParams();

  const studentId = params.stid;

  const getStudent = async () => {
    submitRequest({
      url: "/academy/student-profile",
      params: {
        school_id: school.id,
        student_id: studentId,
      },
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setStudentProfile(() => res.profile);
        } else setStudentProfile(false);
      },
      onError: (res) => {
        setStudentProfile(false);
      },
    });
  };

  useEffect(() => {
    if (school && studentProfile) {
      setCampus((_) =>
        school.campuses?.find((campus) => campus.id == studentProfile.campus)
      );
    }
  }, [school, studentProfile]);

  useEffect(() => {
    if (school && studentId) {
      getStudent();
    }
  }, [school, studentId]);

  document.title = `${
    studentProfile
      ? `${studentProfile.user?.first_name} ${studentProfile?.user?.last_name}`
      : "Student Profile"
  } - SchoolMummy`;

  useEffect(() => {
    if (studentProfile) {
      submitRequest({
        url: "/academy/student/reports",
        method: "GET",
        params: {
          student_id: studentProfile.user.id,
          school_id: studentProfile.school.id,
        },
        onSuccess: (response) => {
          if (response.reports) setReports(response.reports);
        },
        onError: (res) => {
          toast.error(res.error || "Reports could not be fetched");
          setReports(false);
        },
      });
    }
  }, [studentProfile]);

  /* ----------------------------- Tabs Config ----------------------------- */
  const tools = useMemo(
    () => [
      {
        label: "Profile",
        value: "profile",
        icon: Info,
        content: <StudentProfile studentProfile={studentProfile} />,
      },
      {
        label: "AI Review",
        value: "ai",
        icon: ChartColumn,
        content: <AIReview studentProfile={studentProfile} reports={reports} />,
      },
      {
        label: "Reports",
        value: "reports",
        icon: FileSpreadsheet,
        content: (
          <StudentReports studentProfile={studentProfile} reports={reports} />
        ),
      },
    ],
    [studentProfile, reports]
  );

  if (studentProfile == null || reports == null) return <CircularLoading />;
  if (!studentProfile) return <NotFound />;
  return (
    <CustomVerticalTab
      tools={tools}
      title={"Student Profile"}
      defaultTab={"profile"}
    />
  );
}

export default Student;
