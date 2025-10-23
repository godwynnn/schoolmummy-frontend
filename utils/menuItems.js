import {
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  ClipboardList,
  Footprints,
  Gamepad2,
  GraduationCap,
  Home,
  LayoutDashboard,
  MessageCircle,
  MessageSquare,
  Monitor,
  Users,
  Video,
} from "lucide-react";

export const menuItems = (group) => {
  if (group === "main") {
    return [
    { title: "Dashboard", icon: LayoutDashboard, to: "/dashboard" },
  { title: "Schools", icon: Building2, to: "/schools" },
  { title: "E-Classroom", icon: Video, to: "/e-classrooms" },
  { title: "Attendance", icon: Footprints, to: "/attendance" },
  { title: "Community", icon: MessageSquare, to: "/community" },
  { title: "Jobs", icon: Briefcase, to: "/job/my" },
  { title: "CBT", icon: ClipboardList, to: "/cbt" },
  { title: "Game", icon: Gamepad2, to: "/games" },
  { title: "AI", icon: Bot, to: "/ai" },
  { title: "Feedback", icon: MessageCircle, to: "/feedback" },
    ];
  } else if (group === "student") {
    return [
      { title: "Dashboard", icon: Home, to: "/student/dashboard" },
      { title: "Reports", icon: BarChart3, to: "/student/reports" },
      { title: "Game", icon: Gamepad2, to: "/games" },
      {
        title: "E-Classroom",
        icon: GraduationCap,
        to: "/student/comingsoon",
      },
      { title: "Community", icon: Users, to: "/community" },
      { title: "CBT", icon: Monitor, to: "/student/comingsoon" },
      { title: "AI", icon: Bot, to: "/student/comingsoon" },
    ];
  }
};
