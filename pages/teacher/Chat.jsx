import { useState, useEffect } from "react";
import { PersonOutline } from "@mui/icons-material";
import CircularLoading from "../../components/CircularLoading";
import Assignments from "./components/Assignments";
import ChatContainer from "../../components/ChatContainer";
import UserAccountMenu from "../../components/UserAccountMenu";
import ClassRoomContainer from "../../components/ClassroomContainer";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import { useParams } from "react-router-dom";
import InfoCard from "../../components/InfoCard";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

export default function Chat() {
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
  return data && profile ? (
    !profile.school.unpaid_invoices ? (
      <ClassRoomContainer
        data={data}
        profile={profile}
        userAccountMenuItems={userAccountMenuItems}
      />
    ) : (
      <div className="p-4">
        <InfoCard
          status={"warning"}
          message={
            "Hello there!, it seems this school's subscription has expired. Kindly check with an Administrator and try again."
          }
        />
      </div>
    )
  ) : (
    <CircularLoading />
  );
}
