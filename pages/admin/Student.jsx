import React, { useEffect, useState } from "react";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useParams } from "react-router-dom";
import { UseStudentsContext } from "../../contexts/admin/StudentsContext";
import StudentProfile from "../../components/admin/StudentProfile";
import CircularLoading from "../../components/CircularLoading";

function Student() {
  const { schools } = useSchoolsContext();
  const { students } = UseStudentsContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const [student, setStudent] = useState(null);
  const params = useParams();
  const studentId = params.id;
  useEffect(() => {
    if (students) {
      setStudent(
        (_) => students.filter((student) => student.id == studentId)[0]
      );
    }
  }, [schools, school, studentId]);
  console.log(student)

  return (
    <section className="md:p-5 p-2">
      <div className="">
        <p className="text-xl font-semibold">Student Profile</p>
      </div>
      <div className="my-10 bg-white rounded-lg p-5">
        {
          student != null ? student?
          <StudentProfile student={student} />
          :
          <p>No student profile found</p>
          :
          <CircularLoading />
        }
      </div>
    </section>
  );
}

export default Student;
