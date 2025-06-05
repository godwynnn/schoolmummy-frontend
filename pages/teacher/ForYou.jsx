import React from "react";
import InvitationCard from "../../components/teacher/InvitationCard";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";

function ForYou() {
  const { teacherProfiles } = useTeacherProfilesContext();

  return (
    <div className="md:p-5 p-3">
      <div className="">
        <span className="text-2xl font-semibold">
          For You
        </span>
      </div>
      <div className="mt-10 flex flex-col items-center">
        <div className="flex flex-col gap-2 w-full items-center">
          {teacherProfiles?.invitations?.slice(0, 4).map((invitation, _) => (
            <InvitationCard invitation={invitation} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ForYou;
