import CircularLoading from "../../../components/CircularLoading";
import { useUserContext } from "../../../contexts/UserContext";
import Participant from "./Participant";

function Participants({ classroom, setClassroom }) {
  const { user } = useUserContext();
  return classroom != null ? (
    <div className="">
      <Participant
        classroom={classroom}
        participant={classroom.user}
        isAdmin
        key={classroom.user.id}
      />
      {classroom.teachers.map((participant) => (
        <Participant
        setClassroom={setClassroom}
          participant={participant.user}
          key={participant.user.id}
          classroom={classroom}
          isTeacher
         
        />
      ))}
      {classroom.students.map((student) => (
        <Participant
        setClassroom={setClassroom}
          participant={student.user}
          key={student.user.id}
          classroom={classroom}         
        />
      ))}
      {classroom.admins.map((admin) => (
        <Participant
        setClassroom={setClassroom}
          participant={admin}
          key={admin.id}
          isAdmin
          classroom={classroom}
          showMenu={false}
        />
      ))}
      {classroom.participants.map((participant) => (
        <Participant
        setClassroom={setClassroom}
          participant={participant}
          key={participant.id}
          classroom={classroom}
          showMenu={false}
        />
      ))}
    </div>
  ) : (
    <CircularLoading />
  );
}

export default Participants;
