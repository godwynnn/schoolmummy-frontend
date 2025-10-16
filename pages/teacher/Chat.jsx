import { PersonOutline } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ChatContainer from "../../components/ChatContainer";
import CircularLoading from "../../components/CircularLoading";
import ClassRoomContainer from "../../components/ClassroomContainer";
import InfoCard from "../../components/InfoCard";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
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
          teacherProfiles.teacher_class_profiles.filter(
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
    !profile.unpaid_invoices ? (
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
