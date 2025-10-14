import {
  ApartmentOutlined,
  CalendarMonthOutlined,
  HistoryOutlined,
  NoteOutlined,
  PeopleOutlined,
  SettingsOutlined
} from "@mui/icons-material";
import { FileQuestion } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import ClickableCard from "../../components/ClickableCard";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";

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
      title: "Classes",
      color: "border-green-200",
      icon: PeopleOutlined,
      url: `/schools/classes/${schoolId}`,
      desc: "Class manager - add and remove classes",
    },
    {
      title: "Subjects",
      color: "border-purple-200",
      icon: NoteOutlined,
      url: `/schools/subjects/${schoolId}`,
      desc: "Subject manager - add and remove subjects",
    },
    {
      title: "Sessions",
      color: "border-purple-200",
      icon: CalendarMonthOutlined,
      url: `/schools/sessions/${schoolId}`,
      desc: "Session manager - add and remove session",
    },
    {
      title: "Academic Cycle",
      color: "border-purple-200",
      icon: HistoryOutlined,
      url: `/schools/academic-cycles/${schoolId}`,
      desc: "Academic cycle manager - add and remove terms/semesters",
    },
    {
      title: "Campuses",
      color: "border-purple-200",
      icon: ApartmentOutlined,
      url: `/schools/campuses/${schoolId}`,
      desc: "Campus manager - add and remove campuses, etc",
    },
    {
      title: "Test Types",
      color: "border-purple-200",
      icon: FileQuestion,
      url: `/schools/tests/${schoolId}`,
      desc: "Test manager - add and remove test types like tests, exams etc",
    },
    {
      title: "Profile",
      icon: SettingsOutlined,
      url: `/schools/profile/${schoolId}`,
      color: "border-gray-200",
      desc: "Change campus profile and other settings",
    },
  ];
  return school != null ? (
    <div className="p-3">
      <div>
        <span className="text-gray-500">School Manager</span>
      </div>
      <div className="container pb-3">
        <p className="text-xl font-semibold ">{school?.name}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-5 max-w-7xl mx-auto mt-5">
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
