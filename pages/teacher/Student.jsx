import React, { useEffect, useState } from "react";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useParams } from "react-router-dom";
import { UseStudentsContext } from "../../contexts/admin/StudentsContext";
import Button from "../../components/Button";
import { TrashIcon } from "@heroicons/react/20/solid";
import LinkButton from "../../components/LinkButton";
import StudentProfile from "../../components/admin/StudentProfile";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import CircularLoading from "../../components/CircularLoading";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import { GET } from "../../utils/request";
import { useLoadingContext } from "../../contexts/LoadingContext";
import StudentReports from "../../components/teacher/StudentReports";

function Student() {
  const { teacherProfiles } = useTeacherProfilesContext();
  const [student, setStudent] = useState(false);
  const params = useParams();
  const [campusProfile, setcampusProfile] = useState(false);
  const campusId = params.cid;
  const studentId = params.id;
  const { setIsLoading } = useLoadingContext();
  const [reports, setReports] = useState("");

  // useEffect(() => {
  //   setIsLoading(() => true);
  //   GET({
  //     url: "/teacher/student/reports",
  //     params: {
  //       student_id: studentId,
  //     },
  //   }).then((response) => {
  //     setIsLoading(() => false);
  //     if (response.status == "success") {
  //       setReports(response.reports);
  //     }
  //   });
  //   setIsLoading(() => false);
  // }, []);

  useEffect(() => {
    if (campusProfile) {
      setStudent(
        (_) =>
          campusProfile.students.filter((student) => student.id == studentId)[0]
      );
    }
  }, [campusProfile]);

  useEffect(() => {
    if (teacherProfiles) {
      setReports((_) =>
        teacherProfiles.reports.filter((report) => report.student == studentId)
      );
    }
  }, [teacherProfiles]);

  useEffect(() => {
    if (teacherProfiles) {
      setcampusProfile(
        (_) =>
          teacherProfiles.campus_profiles.filter(
            (campusProfile) => campusProfile.campus.id == campusId
          )[0]
      );
    }
  }, [teacherProfiles]);

  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="">
      <div className="container pb-3">
        <span className="text-lg rounded-full p-1 bg-gray-200 px-3 font-semibold">
          /Student Profile
        </span>

        <p className="md:text-2xl mt-10">
          <span className="font-semibold">
            {student.first_name} {student.last_name}
          </span>{" "}
          - {student.current_class?.section.name} {student.current_class?.index}
        </p>
      </div>
      <Tabs
        onSelect={(index) => setActiveTab(() => index)}
        className={`flex flex-col relative`}
      >
        <TabList
          className={`flex flex-wrap gap-3 w-full bg-white mt-5 text-sm font-semibold mb-10`}
        >
          <Tab>
            <button
              type="button"
              className={`${
                activeTab == 0 ? "bg-black text-white" : ""
              } cursor-pointer inline-flex flex-col items-center rounded-full justify-center px-3 py-1 hover:bg-gray-100 hover:text-black group text-black`}
            >
              Personal
            </button>
          </Tab>
          <Tab>
            <button
              type="button"
              className={`${
                activeTab == 1 ? "bg-black text-white" : ""
              } cursor-pointer inline-flex flex-col items-center rounded-full justify-center px-3 py-1 hover:bg-gray-100 hover:text-black group text-black`}
            >
              Reports
            </button>
          </Tab>
        </TabList>

        <TabPanel>
          <div className="">
            {student ? (
              <StudentProfile student={student} />
            ) : (
              <CircularLoading />
            )}
          </div>
        </TabPanel>
        <TabPanel>
          <StudentReports reports={reports} campus={campusProfile} />
        </TabPanel>
      </Tabs>
    </section>
  );
}

export default Student;
