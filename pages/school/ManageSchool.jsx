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
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";

export default function ManageSchool() {
  const { schoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const navigate = useNavigate();

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(() => schoolProfiles.find((s) => s.id == schoolId) || "");
    }
  }, [schoolProfiles, schoolId]);

  const tools = [
    {
      title: "Teachers",
      color: "border-green-200",
      icon: Users,
      url: `/business/school/teachers/${schoolId}`,
      desc: "Teachers manager - add and remove classes",
    },
    {
      title: `${school?.academic_class_name || 'Classes'}`,
      color: "border-green-200",
      icon: School,
      url: `/business/school/manage/${school?.academic_class_name}/${schoolId}`,
      desc: `${school?.academic_class_name || 'Class'} manager - add and remove ${school?.academic_class_name || 'classes'} `,
    },
    {
      title: 'Faculties',
      color: "border-green-200",
      icon: GraduationCap,
      url: `/business/school/manage/faculties/${schoolId}`,
      desc: "Faculties manager - add and remove faculties",
    },
    {
      title: 'Departments',
      color: "border-green-200",
      icon: GitBranch,
      url: `/business/school/manage/departments/${schoolId}`,
      desc: "Departments manager - add and remove departments",
    },
    {
      title: "Subjects",
      color: "border-purple-200",
      icon: NotebookText,
      url: `/business/school/subjects/${schoolId}`,
      desc: "Subjects manager - add and remove subjects",
    },
    {
      title: "Sessions",
      color: "border-purple-200",
      icon: CalendarDays,
      url: `/business/school/sessions/${schoolId}`,
      desc: "Sessions manager - add and remove session",
    },
    {
      title: "Academic Cycle",
      color: "border-purple-200",
      icon: History,
      url: `/business/school/academic-cycles/${schoolId}`,
      desc: "Academic cycles manager - add and remove terms/semesters",
    },
    {
      title: "Campuses",
      color: "border-purple-200",
      icon: Building2,
      url: `/business/school/campuses/${schoolId}`,
      desc: "Campuses manager - add and remove campuses, etc",
    },
    {
      title: "Test Types",
      color: "border-purple-200",
      icon: FileQuestion,
      url: `/business/school/tests/${schoolId}`,
      desc: "Tests manager - add and remove test types like tests, exams etc",
    },
    {
      title: "ID Cards",
      color: "border-purple-200",
      icon: IdCard,
      url: `/business/school/${schoolId}/manage/cards`,
      desc:"ID manager - View and download teacher and student ID cards"
    },
    {
      title: "Profile",
      color: "border-gray-200",
      icon: Settings,
      url: `/business/school/profile/${schoolId}`,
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
