import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import StudentProfile from "../../components/teacher/StudentProfile";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import CircularLoading from "../../components/CircularLoading";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import StudentReports from "../../components/teacher/StudentReports";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";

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
  const [school, setSchool] = useState(null);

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
        setSchool(()=>campusProfile.school)
        setClassProfile(
          (_) =>
            campusProfile.class_profiles?.filter(
              (classProfile) => classProfile.students.filter((student,_)=>student.id ==studentId)
            )[0]
        );
      }
    }, [campusProfile]);

  useEffect(()=>{
    if(student){
      GET({url:'/teacher/student/reports',params:{student_id:student.id, school_id:school.id}}).then((response)=>{
        if(response.reports) setReports((response.reports))
        else if(response.error) toastMessage('error',response.error)
      })
    }
  },[student])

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

  console.log("campusProfile", campusProfile);
  const [activeTab, setActiveTab] = useState('profile');
  const data = [
    {
      label: "Profile",
      value: "profile",
      content: student ? (
        <StudentProfile studentProfile={student} school={school} teacher_is_admin = {campusProfile.is_admin} />
      ) : (
        <CircularLoading />
      ),
    },
    {
      label: "Reports",
      value: "reports",
      content: reports != null ? reports.length ? <StudentReports reports={reports}/> :<p>No reports to show</p> : <CircularLoading />,
    },
  ];

  return (
    <Tabs value={activeTab}>
      <TabsHeader
        className="rounded-none border-b border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-5"
        indicatorProps={{
          className:
            "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none",
        }}
      >
        {data.map(({ label, value }) => (
          <Tab
            key={value}
            value={value}
            onClick={() => setActiveTab(value)}
            className={`${
              activeTab === value ? "text-teal-700" : ""
            } w-max text-sm p-2`}
          >
            {label}
          </Tab>
        ))}
      </TabsHeader>
      <TabsBody>
        {data.map(({ value, content }) => (
          <TabPanel key={value} value={value} className="">
            {content}
          </TabPanel>
        ))}
      </TabsBody>
    </Tabs>
  );
}

export default Student;
