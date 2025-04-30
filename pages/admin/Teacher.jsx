import React, { useEffect, useState } from "react";
import { UseSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import { TrashIcon } from "@heroicons/react/20/solid";
import LinkButton from "../../components/LinkButton";
import TeacherProfile from "../../components/admin/TeacherProfile";
import { UseTeachersContext } from "../../contexts/admin/TeachersContext";
import CircularLoading from "../../components/CircularLoading";
import { UseCampusesContext } from "../../contexts/admin/CampusesContext";

function Teacher() {
  const { schools } = UseSchoolsContext();
  const { campuses } = UseCampusesContext();
  const { teachers } = UseTeachersContext();
  const [school, setSchool] = useState(false);
  const [teacherCampuses, setTeacherCampuses] = useState(false);
  const [teacher, setTeacher] = useState(false);
  const params = useParams();
  const teacherId = params.id;
  const schoolId = params.sid;


  useEffect(() => {
    if (teachers) {
      setTeacher(
        (_) => teachers.filter((teacher) => teacher.id == teacherId)[0]
      );
    }
  }, [schools, school, teacherId]);


  useEffect(() => {
    if (campuses && teacher) {
      setTeacherCampuses(
        (_) => campuses.filter((campus) => teacher.campuses.includes(campus.id))
      );
    }
  }, [teacher,campuses]);

  useEffect(() => {
    if (schools && teacher) {
      setSchool(
        (_) => schools.filter((school) => school.id == schoolId)[0]
      );
    }
  }, [schools, teacher]);


  
  return (
    <section className="">
      <div className="container border-b border-b-gray-200 pb-3 mb-10 w-full">
        <p className="text-lg">Teacher Profile</p>
      </div>
      {teacher ? (
        <div className="my-10 bg-white rounded-lg p-5">
          <TeacherProfile teacher={teacher} teacherCampuses={teacherCampuses} school={school} schools={schools} />

        </div>
      ) : (
        <CircularLoading />
      )}
    </section>
  );
}

export default Teacher;
