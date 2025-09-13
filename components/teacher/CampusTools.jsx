import { DirectionsWalk, Pin, SettingsOutlined } from "@mui/icons-material";
import React from "react";
import { Link } from "react-router-dom";

function CampusTools({ campus, school }) {
  const tools = [
    // {
    //   title: "Report PINs",
    //   icon: <Pin className="text-green-600" />,
    //   url: `/sms/teacher/campus/tools/pins/${school.id}/${campus.id}`,
    //   // desc:""
    // },
    {
      title: "Attendance",
      icon: <DirectionsWalk className="text-purple-600" />,
      url: `/sms/teacher/campus/tools/attendance/${school.id}/${campus.id}`,
      // desc:""
    },
    {
      title: "Settings",
      icon: <SettingsOutlined className="text-gray-600" />,
      url: `/sms/teacher/campus/tools/settings/${school.id}/${campus.id}`,

      // desc:""
    },
  ];
  return (
    <div>
      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {tools.map((tool, idx) => (
          <Link
            to={tool.url}
            key={idx}
            className="relative p-4 rounded-2xl shadow-md hover:scale-105 transition-transform duration-300"
          >
            <p className=""> {tool.icon}</p>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {tool.title}
            </h3>
            {/* <p className="text-gray-300 text-sm">{tool.desc}</p> */}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default CampusTools;
