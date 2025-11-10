import {
  BarChart3,
  BrainCircuit,
  Briefcase,
  Building2,
  ClipboardList,
  Footprints,
  Gamepad2,
  LayoutDashboard,
  MessageCircle,
  MessageSquare,
  Video,
} from "lucide-react";

export const menuItems = (group) => {
  if (group === "main") {
    return [
      { title: "Learn", icon: BrainCircuit, to: "/" },
      { title: "Dashboard", icon: LayoutDashboard, to: "/dashboard" },
      { title: "Reports", icon: BarChart3, to: "/reports" },
      { title: "Classrooms", icon: Video, to: "/classrooms" },
      { title: "Manage Schools", icon: Building2, to: "/schools" },
      { title: "Attendance", icon: Footprints, to: "/attendance" },
      { title: "Community", icon: MessageSquare, to: "/community" },
      { title: "Jobs", icon: Briefcase, to: "/job/market" },
      { title: "CBT", icon: ClipboardList, to: "/cbt" },
      { title: "Game", icon: Gamepad2, to: "/games" },
      { title: "Feedback", icon: MessageCircle, to: "/feedback" },
    ];
  } else if (group === "student") {
    return [
      { title: "Learn", icon: BrainCircuit, to: "/" },

      { title: "Dashboard", icon: LayoutDashboard, to: "/dashboard" },
      { title: "Reports", icon: BarChart3, to: "/reports" },
      { title: "Classrooms", icon: Video, to: "/classrooms" },
      { title: "Manage Schools", icon: Building2, to: "/schools" },
      { title: "Attendance", icon: Footprints, to: "/attendance" },
      { title: "Community", icon: MessageSquare, to: "/community" },
      { title: "Jobs", icon: Briefcase, to: "/job/market" },
      { title: "CBT", icon: ClipboardList, to: "/cbt" },
      { title: "Game", icon: Gamepad2, to: "/games" },
      { title: "Feedback", icon: MessageCircle, to: "/feedback" },
    ];
  }
};
