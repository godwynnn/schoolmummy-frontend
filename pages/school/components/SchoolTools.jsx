import {
    CalendarMonthOutlined,
    NoteOutlined,
    PeopleOutlined,
    SettingsOutlined,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import ClickableCard from "../../../components/ClickableCard";

export default function SchoolTools({ school }) {

  const navigate = useNavigate()
  const tools = [
    {
      title: "Class Manager",
      color: "border-green-200",
      icon: PeopleOutlined,
      url: `/business/schools/classes/${school.id}`,
      desc: "Class manager - add and remove classes",
    },
    {
      title: "Subject Manager",
      color: "border-purple-200",
      icon: NoteOutlined,
      url: `/business/schools/subjects/${school.id}`,
      desc: "Subject manager - add and remove subjects",
    },
    {
      title: "Session Manager",
      color: "border-purple-200",
      icon: CalendarMonthOutlined,
      url: `/business/schools/sessions/${school.id}`,
      desc: "Session manager - add and remove subjects",
    },
    {
      title: "Profile",
      icon: SettingsOutlined,
      url: `/business/schools/profile/${school.id}`,
      color: "border-gray-200",
      desc: "Change campus profile and other settings",
    },
  ];
  return (
    <div>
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
  );
}
