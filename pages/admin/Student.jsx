import React, { useEffect, useState } from "react";
import { UseSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useParams } from "react-router-dom";
import { UseStudentsContext } from "../../contexts/admin/StudentsContext";
import Button from "../../components/Button";
import { TrashIcon } from "@heroicons/react/20/solid";
import LinkButton from "../../components/LinkButton";
import StudentProfile from "../../components/student/Profile";

function Student() {
  const { schools } = UseSchoolsContext();
  const { students } = UseStudentsContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const [student, setStudent] = useState(false);
  const params = useParams();
  const studentId = params.id;
  useEffect(() => {
    if (students) {
      setStudent(
        (_) => students.filter((student) => student.id == studentId)[0]
      );
    }
  }, [schools, school, studentId]);

  // useEffect(() => {
  //   if (schools) {
  //     let school = schools.filter((filterdSchool,_)=>filterdSchool.campuses.filter((campus,_)=>campus.id == ))
  //     setCampus((_) => schools.campuses?.filter((campus) => campus.id == campusId)[0]);
  //     setSchool((_) => schools.filter((school) => school.id == schoolId)[0]);
  //   }
  // }, [schools,school,studentId]);

  return (
    <section className="">
      <div className="container border-b border-b-gray-200 pb-3 mb-10 w-full">
        <p className="text-lg">Student Profile</p>
      </div>
      <div className="my-10 bg-white rounded-lg shadow-md p-5">
        <StudentProfile student={student} />
        <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize mt-5">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold text-lg text-gray-600">Security</p>{" "}
          </div>

          <div className="">
            <p className="flex flex-col gap-2">
              <span className="font-semibold"> Password</span>{" "}
              <span>{student.password}</span>
              <LinkButton
                to={`/profile/password/change`}
                text={"Change Password"}
                className={"py-1"}
              />
            </p>
          </div>
          <div className="mt-5">
            <p className="flex flex-col gap-2">
              <span className="font-semibold"> Email:</span>{" "}
              <span className="lowercase">{student?.email}</span>
              <LinkButton
                to={`/profile/email/change`}
                text={"Change Email"}
                className={"py-1"}
              />
            </p>
          </div>
        </div>
        <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize mt-5">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold text-lg text-gray-600">Account</p>{" "}
          </div>

          <div className="flex flex-wrap mt-10">
            <Button
              icon={<TrashIcon width={15} />}
              className={
                "hover:bg-red-500 bg-transparent text-red-500 border-2 border-red-500"
              }
              textColor={"hover:text-white text-red-500"}
              text={"Remove Student Account"}
            ></Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Student;
