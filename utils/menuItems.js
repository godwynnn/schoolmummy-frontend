import {
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  ClipboardList,
  Footprints,
  Gamepad2,
  LayoutDashboard,
  MessageCircle,
  MessageSquare,
  Video
} from "lucide-react";

export const menuItems = (group) => {
  if (group === "main") {
    return [
      { title: "Dashboard", icon: LayoutDashboard, to: "/dashboard" },
      { title: "Reports", icon: BarChart3, to: "/reports" },
      { title: "Classrooms", icon: Video, to: "/classrooms" },
  { title: "Manage Schools", icon: Building2, to: "/schools" },
  { title: "Attendance", icon: Footprints, to: "/attendance" },
  { title: "Community", icon: MessageSquare, to: "/community" },
  { title: "Jobs", icon: Briefcase, to: "/job/market" },
  { title: "CBT", icon: ClipboardList, to: "/cbt" },
  { title: "Game", icon: Gamepad2, to: "/games" },
  { title: "AI", icon: Bot, to: "/ai" },
  // { title: "AI", icon: Bot, to: "/ai" },
  { title: "Feedback", icon: MessageCircle, to: "/feedback" },
    ];
  } else if (group === "student") {
    return [
      { title: "Dashboard", icon: LayoutDashboard, to: "/dashboard" },
      { title: "Reports", icon: BarChart3, to: "/reports" },
      { title: "Classrooms", icon: Video, to: "/classrooms" },
  { title: "Manage Schools", icon: Building2, to: "/schools" },
  { title: "Attendance", icon: Footprints, to: "/attendance" },
  { title: "Community", icon: MessageSquare, to: "/community" },
  { title: "Jobs", icon: Briefcase, to: "/job/market" },
  { title: "CBT", icon: ClipboardList, to: "/cbt" },
  // { title: "Jobs", icon: Briefcase, to: "/job/my" },
  // { title: "CBT", icon: ClipboardList, to: "/cbt" },
  { title: "Game", icon: Gamepad2, to: "/games" },
  { title: "AI", icon: Bot, to: "/ai" },
  // { title: "AI", icon: Bot, to: "/ai" },
  { title: "Feedback", icon: MessageCircle, to: "/feedback" },
   
    ];
  }
};
