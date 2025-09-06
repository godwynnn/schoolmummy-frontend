import { useState, useEffect } from "react";
import {
  PersonOutline,
} from "@mui/icons-material";
import CircularLoading from "../../components/CircularLoading";
import Chat from "./components/Chat";
import Assignments from "./components/Assignments";
import { useStudentProfileContext } from "../../contexts/student/StudentContext";
import ChatContainer from "../../components/ChatContainer";
import UserAccountMenu from "../../components/UserAccountMenu";
import ClassRoomContainer from "../../components/ClassroomContainer";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

export default function VirtualClassroom() {
  const [data, setData] = useState(null);
  const { studentProfile } = useStudentProfileContext();
  document.title = `E-Classroom - SchoolMummy`;
  useEffect(() => {
    if (studentProfile) {
      setData(() => [
        {
          label: "Chat",
          value: "chat",
          content: studentProfile ? (
            <ChatContainer profile={studentProfile} />
          ) : (
            <CircularLoading />
          ),
        },
        // {
        //   label: "Assignments",
        //   value: "assignments",
        //   content: <Assignments />,
        // },
        // {
        //   label: "Participants",
        //   value: "participants",
        //   content: <Participants />,
        // },
      ]);
    }
  }, [studentProfile]);

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/student/profile" },
  ];
  return (
    <ClassRoomContainer  data={data} profile={studentProfile} userAccountMenuItems={userAccountMenuItems} />
  );
}
