import { useEffect, useState } from "react";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";
import Participant from "./Participant";

function Participants({
  classProfile,
  schoolProfile,

}) {
  const { user } = useUserContext();
  const [studentProfiles, setStudentProfiles] = useState([]);
  const [teacherProfiles, setTeacherProfiles] = useState([]);

  const getStudents = async () => {
    submitRequest({
      url: "/teacher/school/class/students",
      params:{school_id:schoolProfile.school.id,school_class_id:classProfile.school_class.id},
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setStudentProfiles(() => res.profiles);
        }
      },
    });
  };
  const getTeachers = async () => {
    submitRequest({
      url: "/teacher/school/class/teachers",
      params:{school_id:schoolProfile.school.id,school_class_id:classProfile.school_class.id},
      method: "GET",
      onSuccess: (res) => {
        if (res.status == "success") {
          setTeacherProfiles(() => res.profiles);
        }
      },
    });
  };

  useEffect(() => {
    if (classProfile) {
      getStudents();
      getTeachers();
    }
  }, [classProfile]);

  console.log(teacherProfiles)
  return (
    <div className="flex-1 pt-15 relative p-2">
      <Participant
        participant={classProfile.user}
        key={classProfile.user.id}
        classProfile={classProfile}
        profile={classProfile}
        schoolProfile={schoolProfile}
        isTeacher
      />
      {teacherProfiles.filter((tp)=>tp.user.id != user.id).map((participant) => (
        <Participant
          key={participant.id}
          participant={participant.user}
          isTeacher
          schoolProfile={schoolProfile}
          classProfile={classProfile}
        />
      ))}
      {studentProfiles?.map((student) => (
        <Participant
          key={student.user.id}
          classProfile={classProfile}
          schoolProfile={schoolProfile}
          profile={student}
        />
      ))}
    </div>
  );
}

export default Participants;
