import React, { useEffect, useState } from "react";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useParams } from "react-router-dom";
import { UseStudentsContext } from "../../contexts/admin/StudentsContext";
import StudentProfile from "../../components/admin/StudentProfile";
import CircularLoading from "../../components/CircularLoading";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import StudentReports from "../../components/admin/StudentReports";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";

function Student() {
  const { schools } = useSchoolsContext();
  const { studentsProfiles } = UseStudentsContext();
  const [school, setSchool] = useState(null);
  const [studentProfile, setStudentProfile] = useState(null);
  const [reports, setReports] = useState(null);
  const params = useParams();
  const studentId = params.stid;
  const schoolId = params.scid;
  document.title = `${studentProfile?.student?.user?.first_name} ${studentProfile?.student.user?.last_name} - SchoolMummy`;
  useEffect(() => {
    if (school) {
      setStudentProfile(
        (_) =>school.students.filter((studentProfile) => studentProfile.id == studentId)[0]
      );
    }
  }, [school, studentId]);
  
  useEffect(() => {
    if (schools) {
      setSchool(
        (_) => schools.filter((school) => school.id == schoolId)[0]
      );
    }
  }, [schools, studentId]);

  const [activeTab, setActiveTab] = React.useState("profile");

  const data = [
    {
      label: "Profile",
      value: "profile",
      content: studentProfile ? (
        <StudentProfile studentProfile={studentProfile} school={school} />
      ) : (
        <CircularLoading />
      ),
    },
    {
      label: "Reports",
      value: "reports",
      content: reports != null ? reports.length ? <StudentReports reports={reports} studentProfile={studentProfile} schoolId={schoolId} /> :<p>No reports to show</p> : <CircularLoading />,
    },
  ];


  useEffect(()=>{
    if(studentProfile){
      GET({url:'/admin/student/reports',params:{student_id:studentProfile.id}}).then((response)=>{
        if(response.reports) setReports((response.reports))
        else if(response.error) toastMessage('error',response.error)
      })
    }
  },[studentProfile])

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
