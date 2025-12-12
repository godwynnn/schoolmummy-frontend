import { useState, useEffect } from "react";
import {
  PersonOutline,
} from "@mui/icons-material";
import CircularLoading from "../../components/CircularLoading";
import { useStudentProfileContext } from "../../contexts/student/StudentContext";
import ChatContainer from "../../components/ChatContainer";
import ClassRoomContainer from "../../components/ClassroomContainer";

export default function Chat() {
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
    studentProfile ?
    <ClassRoomContainer profile={studentProfile} userAccountMenuItems={userAccountMenuItems} />
    :
    <CircularLoading />
  );
}
