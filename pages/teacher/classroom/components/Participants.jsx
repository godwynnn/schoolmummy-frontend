import { UserPlus2 } from "lucide-react";
import Button from "../../../../components/Button";
import CircularLoading from "../../../../components/CircularLoading";
import { useModalContext } from "../../../../contexts/ModalContext";
import { useUserContext } from "../../../../contexts/UserContext";
import InviteParticipants from "./InviteParticipants";
import Participant from "./Participant";

function Participants({ classroom, setClassroom }) {
  const { setModalStatus } = useModalContext();

  const { user } = useUserContext();
  return classroom != null ? (
    <div className="">
      <div className="flex justify-between flex-wrap mb-5 items-center">
                <div>
          <p className="font-semibold text-xl ">Participants</p>
        </div>
        <Button
          onClick={() =>
            setModalStatus(() => ({
              isOpen: true,
              content: (
                <InviteParticipants
                  classroom={classroom}
                />
              ),
              title: "Invite Participants",
            }))
          }
          Icon={UserPlus2}
          text={"Invite"}
        />
      </div>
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
          showMenu
        />
      ))}
    </div>
  ) : (
    <CircularLoading />
  );
}

export default Participants;
