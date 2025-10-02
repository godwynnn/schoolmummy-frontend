import {
  BusinessOutlined,
  BusinessRounded,
  ChatBubbleOutline,
  ChatBubbleRounded,
  ChatOutlined,
  ChatRounded,
  DashboardOutlined,
  DashboardRounded,
  DirectionsWalk,
  DirectionsWalkRounded,
  GamepadOutlined,
  GamepadRounded,
  ScoreOutlined,
  ScoreRounded,
  SmartToyOutlined,
  SmartToyRounded,
  VideoCallOutlined,
  VideoCallRounded,
  WorkOutline,
  WorkRounded
} from "@mui/icons-material";

export const menuItems = (group) => {
  if (group == "main") {
    return [
      {
        title: "Dashboard",
        icon1: DashboardOutlined,
        icon2: DashboardRounded,
        to: "/dashboard",
      },
      {
        title: "Schools",
        icon1: BusinessOutlined,
        icon2: BusinessRounded,
        to: "/schools",
      },
      {
        title: "E-Classroom",
        icon1: VideoCallOutlined,
        icon2: VideoCallRounded,
        to: "/e-classrooms",
      },

      {
        title: "Attendance",
        icon1: DirectionsWalk,
        icon2: DirectionsWalkRounded,
        to: "/attendance",
      },
      {
        title: "Community",
        icon1: ChatOutlined,
        icon2: ChatRounded,
        to: "/community",
      },
      { title: "Jobs", icon: WorkOutline, icon2: WorkRounded, to: "/job/my" },
      {
        title: "CBT",
        icon1: ScoreOutlined,
        icon2: ScoreRounded,
        to: "/schools/comingsoon",
      },
      {
        title: "Game",
        icon1: GamepadRounded,
        icon2: GamepadOutlined,
        to: "/games",
      },
      {
        title: "AI",
        icon1: SmartToyOutlined,
        icon2: SmartToyRounded,
        to: "/schools/comingsoon",
      },
      {
        title: "Feedback",
        icon1: ChatBubbleOutline,
        icon2: ChatBubbleRounded,
        to: "/feedback",
      },
    ];
  } else if (group == "student") {
    return [
      { title: "Dashboard", icon: HomeIcon, to: "/student/dashboard" },
      { title: "Reports", icon: AssessmentOutlined, to: "/student/reports" },
      { title: "Game", icon: GamepadOutlined, to: "/games" },
      {
        title: "E-Classroom",
        icon: CastForEducationOutlined,
        to: "/student/classroom",
      },
      { title: "Community", icon: UserGroupIcon, to: "/community" },
      { title: "CBT", icon: ComputerDesktopIcon, to: "/student/comingsoon" },
      { title: "AI", icon: SmartToyOutlined, to: "/student/comingsoon" },
    ];

   
  }
};
