import CircularLoading from "../../../components/CircularLoading";
import { useUserContext } from "../../../contexts/UserContext";
import Participant from "./Participant";

function Participants({ profile }) {
  console.log(profile)
  const { user } = useUserContext();
  return profile != null ? (
    <div className="flex-1 pt-15 relative p-2">
      <Participant
        participant = {user}
        key={user.id}
        isTeacher
      />
      {profile.class_profile?.teachers.map((participant) => (
        <Participant
          key={participant.id}
          participant={participant}
          isTeacher
        />
      ))}
      {profile.class_profile?.students?.map((student) => (
        <Participant
          key={student.user.id}
          profile={student}
        />
      ))}

    </div>
  ) : (
    <CircularLoading />
  );
}

export default Participants;
