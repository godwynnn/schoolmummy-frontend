import {
  BarChart3,
  Briefcase,
  Building2,
  ChartBar,
  ClipboardList,
  Computer,
  Footprints,
  Gamepad2,
  Home,
  LayoutDashboard,
  MessageCircle,
  MessageSquare,
  School2,
  UserStar,
  Video
} from "lucide-react";

export const menuItems = (group) => {
  if (group === "main") {
    return [
      // { title: "Learn", icon: BrainCircuit, to: "/" },
      { title: "Dashboard", icon: LayoutDashboard, to: "/" },
      { title: "Student tools", icon: UserStar, to: "/student/dashboard" },
      { title: "Business tools", icon: ChartBar, to: "/business-dashboard" },
      // { title: "Reports", icon: BarChart3, to: "/reports" },
      // { title: "Schools", icon: School2, to: "/schools" },
      // { title: "Classrooms", icon: Video, to: "/classrooms" },
      // { title: "Community", icon: MessageSquare, to: "/community" },
      { title: "Games for kids", icon: Gamepad2, to: "/games" },
      // { title: "CBT", icon: ClipboardList, to: "/cbt" },
      { title: "Jobs", icon: Briefcase, to: "/job/market" },
      { title: "Feedback", icon: MessageCircle, to: "/feedback" },
      // { title: "Manage Schools", icon: Building2, to: "/schools" },
      // { title: "Attendance", icon: Footprints, to: "/attendance" },
    ];
  }else if (group === "student") {
    return [
      // { title: "Learn", icon: BrainCircuit, to: "/" },
      { title: "Dashboard", icon: LayoutDashboard, to: "/student/dashboard" },
      { title: "Mock", icon: Computer, to: "/student/mock" },
      { title: "Schools", icon: School2, to: "/student/schools" },
      { title: "Classrooms", icon: Video, to: "/student/classrooms" },
      { title: "Reports", icon: BarChart3, to: "/student/reports" },
      { title: "Community", icon: MessageSquare, to: "/community" },
      { title: "Games for kids", icon: Gamepad2, to: "/games" },
      // { title: "CBT", icon: ClipboardList, to: "/cbt" },
      { title: "Jobs", icon: Briefcase, to: "/job/market" },
      { title: "Feedback", icon: MessageCircle, to: "/feedback" },
      // { title: "Manage Schools", icon: Building2, to: "/schools" },
      // { title: "Attendance", icon: Footprints, to: "/attendance" },
    ];
  } 
  else  if (group === "business") {
    return [
      // { title: "Learn", icon: BrainCircuit, to: "/" },
      { title: "Home", tag:'business', icon: Home, to: "/business-dashboard" },
      // { title: "Reports", icon: BarChart3, to: "/reports" },
      { title: "Classrooms", icon: Video, to: "/business/classrooms" },
      // { title: "Community", icon: MessageSquare, to: "/community" },

      // { title: "CBT", icon: ClipboardList, to: "/business/cbt" },
      { title: "Jobs", icon: Briefcase, to: "/business/job/market" },
      // { title: "Business tools", icon: ChartBar, to: "/cbt" },
      { title: "Manage Schools", icon: Building2, to: "/business/schools" },
      { title: "Attendance", icon: Footprints, to: "/business/attendance" },
      { title: "Feedback", icon: MessageCircle, to: "/feedback" },
    ];
  } 
  
  else if (group === "student") {
    return [
      // { title: "Learn", icon: BrainCircuit, to: "/" },

      { title: "Dashboard", icon: LayoutDashboard, to: "/" },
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
