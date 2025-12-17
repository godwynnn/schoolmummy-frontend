import CircularLoading from "../../../components/CircularLoading";
import { useUserContext } from "../../../contexts/UserContext";
import Participant from "./Participant";

function Participants({ profile, classProfile, schoolProfile }) {
  const { user } = useUserContext();
  return profile != null ? (
    <div className="flex-1 pt-15 relative p-2">
      <Participant
        participant={user}
        key={user.id}
        classProfile={classProfile}
        schoolProfile={schoolProfile}
        isTeacher
      />
      {profile.class_profile?.teachers.map((participant) => (
        <Participant
          key={participant.id}
          participant={participant}
          isTeacher
          schoolProfile={schoolProfile}
          classProfile={classProfile}
        />
      ))}
      {profile.class_profile?.students?.map((student) => (
        <Participant
          key={student.user.id}
          classProfile={classProfile}
          schoolProfile={schoolProfile}
          profile={student}
        />
      ))}
    </div>
  ) : (
    <CircularLoading />
  );
}

export default Participants;
