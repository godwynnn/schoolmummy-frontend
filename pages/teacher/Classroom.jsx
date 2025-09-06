import { useState, useEffect } from "react";
import { PersonOutline } from "@mui/icons-material";
import CircularLoading from "../../components/CircularLoading";
import Assignments from "./components/Assignments";
import ChatContainer from "../../components/ChatContainer";
import UserAccountMenu from "../../components/UserAccountMenu";
import ClassRoomContainer from "../../components/ClassroomContainer";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import { useParams } from "react-router-dom";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

export default function ClassRoom() {
  const [data, setData] = useState(null);
  const { teacherProfiles } = useTeacherProfilesContext();
  const params = useParams();
  const schoolId = params.spid;
  const campusId = params.cpid;
  const classId = params.clid;
  document.title = `E-Classroom - SchoolMummy`;

  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (teacherProfiles) {
      setProfile(
        () =>
          teacherProfiles.class_profiles.filter(
            (profile) => profile.class.id == classId
          )[0]
      );
    }
  }, [teacherProfiles]);

  console.log(profile);

  useEffect(() => {
    if (profile) {
      setData(() => [
        {
          label: "Chat",
          value: "chat",
          content: profile ? (
            <ChatContainer profile={profile} />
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
  }, [teacherProfiles]);

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/student/profile" },
  ];
  return (
    data && profile ?
    <ClassRoomContainer
      data={data}
      profile={profile}
      userAccountMenuItems={userAccountMenuItems}
    />
    :
    <CircularLoading />
  );
}
