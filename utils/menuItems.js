import {
  BarChart3,
  Briefcase,
  Building2,
  Computer,
  HandHeart,
  Handshake,
  Home,
  LayoutDashboard,
  MessageCircle,
  MessagesSquare,
  School2,
  Sparkles,
  User2,
  UserStar,
  Video,
} from "lucide-react";

export const menuItems = (group) => {
  if (group === "main") {
    return [
      // { title: "Learn", icon: BrainCircuit, to: "/" },
      { title: "Discover", icon: Sparkles, to: "/discover" },
      { title: "Student area", icon: User2, to: "/studentarea" },
      { title: "Teacher workspace", icon: UserStar, to: "/teacherworkspace" },
      { title: "Parent console", icon: HandHeart, to: "/parentconsole" },
      { title: "Manage Schools", icon: School2, to: "/sms" },
      // { title: "Attendance", icon: Footprints, to: "/attendance" },
      { title: "Community", icon: MessagesSquare, to: "/community" },
      // { title: "Games for kids", icon: Gamepad2, to: "/games" },
      { title: "Jobs", icon: Briefcase, to: "/job" },
      { title: "Partner's hub", icon: Handshake, to: "/partner" },
      { title: "Feedback", icon: MessageCircle, to: "/feedback" },
    ];
  } else if (group === "student") {
    return [
      // { title: "Learn", icon: BrainCircuit, to: "/" },
      {
        title: "Dashboard",
        icon: LayoutDashboard,
        to: "/studentarea/dashboard",
      },
      { title: "Mock test", icon: Computer, to: "/studentarea/mock" },
      { title: "Schools", icon: School2, to: "/studentarea/schools" },
      { title: "Classrooms", icon: Video, to: "/studentarea/classrooms" },
      { title: "Reports", icon: BarChart3, to: "/studentarea/reports" },
      { title: "Feedback", icon: MessageCircle, to: "/studentarea/feedback" },
    ];
  } else if (group === "teacher") {
    return [
      // { title: "Learn", icon: BrainCircuit, to: "/" },
      {
        title: "Dashboard",
        icon: LayoutDashboard,
        to: "/teacherworkspace/dashboard",
      },
      { title: "Schools", icon: School2, to: "/teacherworkspace/schools" },
      { title: "Classrooms", icon: Video, to: "/teacherworkspace/classrooms" },
      {
        title: "Feedback",
        icon: MessageCircle,
        to: "/teacherworkspace/feedback",
      },
    ];
  } else if (group === "business") {
    return [
      // { title: "Learn", icon: BrainCircuit, to: "/" },
      { title: "Home", tag: "business", icon: Home, to: "/business" },
      { title: "Classrooms", icon: Video, to: "/teacherworkspace/classrooms" },
      // { title: "Jobs", icon: Briefcase, to: "/sms/job/market" },
      { title: "Manage Schools", icon: Building2, to: "/sms/schools" },
      { title: "Feedback", icon: MessageCircle, to: "/sms/feedback" },
    ];
  }
};
