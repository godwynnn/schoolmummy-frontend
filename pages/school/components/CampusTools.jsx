import { DirectionsWalk, SettingsOutlined } from "@mui/icons-material";
import { Link } from "react-router-dom";

function CampusTools({ campus, school }) {
  const tools = [
    // {
    //   title: "Report PINs",
    //   icon: <Pin className="text-green-600" />,
    //   url: `/campus/tools/pins/${school.id}/${campus.id}`,
    //   desc:"Create, print or download Report PINs",
    //   color:'border-green-200'
    // },
    {
      title: "Attendance",
      color: "border-purple-200",
      icon: <DirectionsWalk className="text-purple-600" />,
      url: `/schools/campus/manage/attendance/${school.id}/${campus.id}`,
      desc:"Manage campus attendance settings and records"
    },
    // {
    //   title: "Class Manager",
    //   color: "border-green-200",
    //   icon: <PeopleOutlined className="text-green-600" />,
    //   url: `/schools/campus/manage/attendance/${school.id}/${campus.id}`,
    //   desc:"Class manager - add and remove classes"
    // },
    {
      title: "Settings",
      icon: <SettingsOutlined className="text-gray-600" />,
      url: `/schools/campus/manage/settings/${school.id}/${campus.id}`,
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

export default CampusTools;
