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
import { useSchoolsContext } from "../../contexts/business/schools/schoolsContext";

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
      url: `/business/schools/teachers/${schoolId}`,
      desc: "Teachers manager - add and remove classes",
    },
    {
      title: `${school?.academic_class_name || 'Classes'}`,
      color: "border-green-200",
      icon: School,
      url: `/business/schools/manage/${school?.academic_class_name}/${schoolId}`,
      desc: `${school?.academic_class_name || 'Class'} manager - add and remove ${school?.academic_class_name || 'classes'} `,
    },
    {
      title: 'Faculties',
      color: "border-green-200",
      icon: GraduationCap,
      url: `/business/schools/manage/faculties/${schoolId}`,
      desc: "Faculties manager - add and remove faculties",
    },
    {
      title: 'Departments',
      color: "border-green-200",
      icon: GitBranch,
      url: `/business/schools/manage/departments/${schoolId}`,
      desc: "Departments manager - add and remove departments",
    },
    {
      title: "Subjects",
      color: "border-purple-200",
      icon: NotebookText,
      url: `/business/schools/subjects/${schoolId}`,
      desc: "Subjects manager - add and remove subjects",
    },
    {
      title: "Sessions",
      color: "border-purple-200",
      icon: CalendarDays,
      url: `/business/schools/sessions/${schoolId}`,
      desc: "Sessions manager - add and remove session",
    },
    {
      title: "Academic Cycle",
      color: "border-purple-200",
      icon: History,
      url: `/business/schools/academic-cycles/${schoolId}`,
      desc: "Academic cycles manager - add and remove terms/semesters",
    },
    {
      title: "Campuses",
      color: "border-purple-200",
      icon: Building2,
      url: `/business/schools/campuses/${schoolId}`,
      desc: "Campuses manager - add and remove campuses, etc",
    },
    {
      title: "Test Types",
      color: "border-purple-200",
      icon: FileQuestion,
      url: `/business/schools/tests/${schoolId}`,
      desc: "Tests manager - add and remove test types like tests, exams etc",
    },
    {
      title: "ID Cards",
      color: "border-purple-200",
      icon: IdCard,
      url: `/business/schools/${schoolId}/manage/cards`,
      desc:"ID manager - View and download teacher and student ID cards"
    },
    {
      title: "Profile",
      color: "border-gray-200",
      icon: Settings,
      url: `/business/schools/profile/${schoolId}`,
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
