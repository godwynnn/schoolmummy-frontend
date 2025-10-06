import {
  CalendarMonthOutlined,
  NoteOutlined,
  PeopleOutlined,
  SettingsOutlined,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function SchoolTools({ school }) {

  const navigate = useNavigate()
  const tools = [
    {
      title: "Class Manager",
      color: "border-green-200",
      icon: PeopleOutlined,
      url: `/schools/classes/${school.id}`,
      desc: "Class manager - add and remove classes",
    },
    {
      title: "Subject Manager",
      color: "border-purple-200",
      icon: NoteOutlined,
      url: `/schools/subjects/${school.id}`,
      desc: "Subject manager - add and remove subjects",
    },
    {
      title: "Session Manager",
      color: "border-purple-200",
      icon: CalendarMonthOutlined,
      url: `/schools/sessions/${school.id}`,
      desc: "Subject manager - add and remove subjects",
    },
    {
      title: "Profile",
      icon: SettingsOutlined,
      url: `/schools/profile/${school.id}`,
      color: "border-gray-200",
      desc: "Change campus profile and other settings",
    },
  ];
  return (
    <div>
      <div className="grid md:grid-cols-3 gap-5 max-w-7xl mx-auto mt-5">
        {tools.map((tool, idx) => (
          <div
            key={idx}
            onClick={() => navigate(tool.url)}
            className="cursor-pointer bg-white rounded-2xl p-5 border-teal-100 border-2 hover:shadow-md hover:bg-teal-50 transition"
          >
            <div className="flex items-center space-x-3">
              <tool.icon className="w-8 h-8 text-teal-500" />
              <div>
                <h2 className="text-xl font-semibold text-teal-700">
                  {tool.title}
                </h2>
                <p className="text-gray-500 text-sm">{tool.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
