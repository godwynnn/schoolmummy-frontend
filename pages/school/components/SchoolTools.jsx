import { NoteOutlined, PeopleOutlined, SettingsOutlined } from "@mui/icons-material";
import { Link } from "react-router-dom";

export default function SchoolTools({ school }) {
  const tools = [
    {
      title: "Class Manager",
      color: "border-green-200",
      icon: <PeopleOutlined className="text-green-600" />,
      url: `/schools/classes/${school.id}`,
      desc:"Class manager - add and remove classes"
    },
    {
      title: "Subject Manager",
      color: "border-purple-200",
      icon: <NoteOutlined className="text-purple-600" />,
      url: `/schools/subjects/${school.id}`,
      desc:"Subject manager - add and remove subjects"
    },
    {
      title: "Profile",
      icon: <SettingsOutlined className="text-gray-600" />,
      url: `/schools/profile/${school.id}`,
      color:'border-gray-200',
      desc:"Change campus profile and other settings"
    },
  ];
  return (
    <div>
      <div className="grid md:grid-cols-3 gap-5 max-w-7xl mx-auto">
        {tools.map((tool, idx) => (
            <Link
              to={tool.url}
              key={idx}
              className={`relative p-4 rounded-2xl hover:scale-101 transition-transform duration-300 border bg-neutral-50 hover:bg-neutral-100 ${tool.color ? tool.color : 'border-neutral-200'}`}
            >
              <p className=""> {tool.icon}</p>
              <h3 className="text-lg font-semibold text-gray-800">
                {tool.title}
              </h3>
              <p className="text-gray-600 text-xs">{tool.desc}</p>
            </Link>
        ))}
      </div>
    </div>
  );
}

