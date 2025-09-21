import React from "react";
import CircularLoading from "../../../components/CircularLoading";
import { Link } from "react-router-dom";
import { ENDPOINT } from "../../../utils/env";
import Participant from "./Participant";
import { useUserContext } from "../../../contexts/UserContext";

function Participants({ classroom, setClassroom }) {
  const { user } = useUserContext();
  return classroom != null ? (
    <div className="p-2">
      <Participant
        classroom={classroom}
        participant={classroom.user}
        key={classroom.user.id}
        instructor
      />
      {classroom.participants.map((participant) => (
        <Participant
        setClassroom={setClassroom}
          participant={participant}
          key={participant.id}
          classroom={classroom}
          showMenu={user.id == classroom.user.id}
        />
      ))}
    </div>
  ) : (
    <CircularLoading />
  );
}

export default Participants;
