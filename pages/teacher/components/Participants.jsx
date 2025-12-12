import CircularLoading from "../../../components/CircularLoading";
import { useUserContext } from "../../../contexts/UserContext";
import Participant from "./Participant";

function Participants({ profile, setProfile }) {
  console.log(profile)
  const { user } = useUserContext();
  return profile != null ? (
    <div className="">
      {profile.class_profile?.teachers.map((participant) => (
        <Participant
          setProfile={setProfile}
          participant={participant.user}
          key={participant.user.id}
          profile={profile}
          isTeacher
        />
      ))}
      <Participant
        profile={profile}
        participant={profile.user}
        key={profile.user.id}
      />
      {profile.class_profile?.students?.map((user) => (
        <Participant
          setProfile={setProfile}
          participant={user}
          key={user.id}
          profile={profile}
        />
      ))}

    </div>
  ) : (
    <CircularLoading />
  );
}

export default Participants;
