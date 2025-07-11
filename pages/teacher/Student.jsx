import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import StudentProfile from "../../components/teacher/StudentProfile";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import CircularLoading from "../../components/CircularLoading";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import { useLoadingContext } from "../../contexts/LoadingContext";
import StudentReports from "../../components/teacher/StudentReports";

function Student() {
  const { teacherProfiles } = useTeacherProfilesContext();
  const [student, setStudent] = useState(null);
  const params = useParams();
  const [campusProfile, setcampusProfile] = useState(null);
  const campusId = params.caid;
  // const classId = params.clid;
  const studentId = params.stid;
  const [reports, setReports] = useState("");
  const [classProfile, setClassProfile] = useState(null);

  document.title = `${student?.user?.first_name || ''} ${student?.user?.last_name || 'Student'} - SchoolMummy`

  useEffect(() => {
    if (classProfile) {
      setStudent(
        (_) =>
          classProfile.students.filter((student) => student.id == studentId)[0]
      );
    }
  }, [classProfile]);

    useEffect(() => {
      if (campusProfile) {
        setClassProfile(
          (_) =>
            campusProfile.class_profiles?.filter(
              (classProfile) => classProfile.students.filter((student,_)=>student.id ==studentId)
            )[0]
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
    <section className="md:p-3 p-2">
      <div className="container pb-3">
        <span className="text-xl font-semibold">
          Student Profile
        </span>

        {/* <p className="md:text-2xl">
          <span className="font-semibold">
            {student?.user?.first_name} {student?.user?.last_name}
          </span>{" "}
          - {student.current_class?.section.name} {student.current_class?.index}
        </p> */}
      </div>
      <Tabs
        onSelect={(index) => setActiveTab(() => index)}
        className={`flex flex-col relative`}
      >
        <TabList
          className={`flex flex-wrap md:gap-1 gap-1 w-full bg-white mt-5 sm:text-sm text-xs font-semibold mb-10`}
        >
          <Tab>
            <button
              type="button"
              className={`${
                activeTab == 0 ? "bg-black text-white" : ""
              } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center md:px-3 px-2 py-1 hover:bg-gray-100 hover:text-black group text-black`}
            >
              Personal
            </button>
          </Tab>
          <Tab>
            <button
              type="button"
              className={`${
                activeTab == 1 ? "bg-black text-white" : ""
              } cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center md:px-3 px-2 py-1 hover:bg-gray-100 hover:text-black group text-black`}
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
          <StudentReports reports={reports} campusProfile={campusProfile} />
        </TabPanel>
      </Tabs>
    </section>
  );
}

export default Student;
