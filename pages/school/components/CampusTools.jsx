import { Footprints, IdCard, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ClickableCard from "../../../components/ClickableCard";

function CampusTools({ campus, school }) {
  const navigate = useNavigate()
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
      icon: Footprints,
      url: `/business/schools/${school.id}/manage/campus/${campus.id}/manage/attendance`,
      desc:"Manage campus attendance settings and records"
    },
    {
      title: "ID Cards",
      color: "border-green-200",
      icon: IdCard,
      url: `/business/schools/${school.id}/manage/campus/${campus.id}/manage/cards`,
      desc:"ID manager - View and download teacher and student ID cards"
    },
    {
      title: "Settings",
      icon: Settings,
      url: `/business/schools/${school.id}/manage/campus/${campus.id}/manage/settings`,
      color:'border-gray-200',
      desc:"Change campus profile and other settings"
    },
  ];
  return (
    <div>
      <div className="grid md:grid-cols-3 gap-5">
        {tools.map((tool, idx) => (
            
          <ClickableCard idx={idx} onClick={()=>navigate(tool.url)} item={tool} />
        ))}
      </div>
    </div>
  );
}

export default CampusTools;
