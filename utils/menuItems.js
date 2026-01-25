import {
  BarChart3,
  Briefcase,
  Building2,
  Computer,
  Footprints,
  Home,
  LayoutDashboard,
  MessageCircle,
  MessagesSquare,
  School2,
  User2,
  UserStar,
  Video
} from "lucide-react";

export const menuItems = (group) => {
  if (group === "main") {
    return [
      // { title: "Learn", icon: BrainCircuit, to: "/" },
      { title: "Home", icon: Home, to: "/" },
      { title: "Student area", icon: User2, to: "/student-area" },
      { title: "Teacher workspace", icon: UserStar, to: "/teacher-workspace" },
      // { title: "Parent", icon: UsersIcon, to: "/parent" },
      { title: "Manage Schools", icon: School2, to: "/sms" },
      { title: "Attendance", icon: Footprints, to: "/attendance" },
      { title: "Community", icon: MessagesSquare, to: "/community" },
      // { title: "Games for kids", icon: Gamepad2, to: "/games" },
      { title: "Jobs", icon: Briefcase, to: "/job" },
      // { title: "Partner's hub", icon: Handshake, to: "/partner" },
      { title: "Feedback", icon: MessageCircle, to: "/feedback" },
    ];
  } else if (group === "student") {
    return [
      // { title: "Learn", icon: BrainCircuit, to: "/" },
      {
        title: "Dashboard",
        icon: LayoutDashboard,
        to: "/student-area/dashboard",
      },
      { title: "Mock test", icon: Computer, to: "/student-area/mock" },
      { title: "Schools", icon: School2, to: "/student-area/schools" },
      { title: "Classrooms", icon: Video, to: "/student-area/classrooms" },
      { title: "Reports", icon: BarChart3, to: "/student-area/reports" },
      { title: "Feedback", icon: MessageCircle, to: "/student-area/feedback" },
    ];
  } else if (group === "teacher") {
    return [
      // { title: "Learn", icon: BrainCircuit, to: "/" },
      {
        title: "Dashboard",
        icon: LayoutDashboard,
        to: "/teacher-workspace/dashboard",
      },
      { title: "Schools", icon: School2, to: "/teacher-workspace/schools" },
      { title: "Classrooms", icon: Video, to: "/teacher-workspace/classrooms" },
      {
        title: "Feedback",
        icon: MessageCircle,
        to: "/teacher-workspace/feedback",
      },
    ];
  } else if (group === "business") {
    return [
      // { title: "Learn", icon: BrainCircuit, to: "/" },
      { title: "Home", tag: "business", icon: Home, to: "/business" },
      { title: "Classrooms", icon: Video, to: "/teacher-workspace/classrooms" },
      // { title: "Jobs", icon: Briefcase, to: "/sms/job/market" },
      { title: "Manage Schools", icon: Building2, to: "/sms/schools" },
      { title: "Feedback", icon: MessageCircle, to: "/sms/feedback" },
    ];
  }
};
