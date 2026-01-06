import {
  Building2,
  CalendarDays,
  FileQuestion,
  GitBranch,
  GraduationCap,
  History,
  IdCard,
  NotebookText,
  School,
  Settings,
  Users
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import ClickableCard from "../../components/ClickableCard";
import { useSchoolsContext } from "../../contexts/sms/schools/schoolsContext";

export default function ManageSchool() {
  const { schools } = useSchoolsContext();
  const [school, setSchool] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const navigate = useNavigate();

  useEffect(() => {
    if (schools) {
      setSchool(() => schools.find((s) => s.id == schoolId) || "");
    }
  }, [schools, schoolId]);

  const tools = [
    {
      title: "Teachers",
      color: "border-green-200",
      icon: Users,
      url: `/sms/schools/${schoolId}/teachers`,
      desc: "Teachers manager - add and remove classes",
    },
    {
      title: `${school?.academic_class_name || 'Classes'}`,
      color: "border-green-200",
      icon: School,
      url: `/sms/schools/${schoolId}/manage/${school?.academic_class_name}`,
      desc: `${school?.academic_class_name || 'Class'} manager - add and remove ${school?.academic_class_name || 'classes'} `,
    },
    {
      title: 'Faculties',
      color: "border-green-200",
      icon: GraduationCap,
      url: `/sms/schools/${schoolId}/manage/faculties`,
      desc: "Faculties manager - add and remove faculties",
    },
    {
      title: 'Departments',
      color: "border-green-200",
      icon: GitBranch,
      url: `/sms/schools/${schoolId}/manage/departments`,
      desc: "Departments manager - add and remove departments",
    },
    {
      title: "Subjects",
      color: "border-purple-200",
      icon: NotebookText,
      url: `/sms/schools/${schoolId}/subjects`,
      desc: "Subjects manager - add and remove subjects",
    },
    {
      title: "Sessions",
      color: "border-purple-200",
      icon: CalendarDays,
      url: `/sms/schools/${schoolId}/sessions`,
      desc: "Sessions manager - add and remove session",
    },
    {
      title: "Academic Cycle",
      color: "border-purple-200",
      icon: History,
      url: `/sms/schools/${schoolId}/academic-cycles`,
      desc: "Academic cycles manager - add and remove terms/semesters",
    },
    {
      title: "Campuses",
      color: "border-purple-200",
      icon: Building2,
      url: `/sms/schools/${schoolId}/campuses`,
      desc: "Campuses manager - add and remove campuses, etc",
    },
    {
      title: "Test Types",
      color: "border-purple-200",
      icon: FileQuestion,
      url: `/sms/schools/${schoolId}/tests`,
      desc: "Tests manager - add and remove test types like tests, exams etc",
    },
    {
      title: "ID Cards",
      color: "border-purple-200",
      icon: IdCard,
      url: `/sms/schools/${schoolId}/manage/cards`,
      desc:"ID manager - View and download teacher and student ID cards"
    },
    {
      title: "Profile",
      color: "border-gray-200",
      icon: Settings,
      url: `/sms/schools/${schoolId}/profile`,
      desc: "Change school profile and other settings",
    },
  ];

  return school != null ? (
    <div className="p-3">
      <div>
        <span className="text-gray-500">School Manager</span>
      </div>
      <div className="container pb-3">
        <p className="text-xl font-semibold">{school?.name}</p>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 max-w-7xl mx-auto mt-5">
        {tools.map((tool, idx) => (
          <ClickableCard
            key={idx}
            item={tool}
            onClick={() => navigate(tool.url)}
          />
        ))}
      </div>
    </div>
  ) : (
    <CircularLoading />
  );
}
