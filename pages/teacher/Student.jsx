import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import StudentProfile from "../../components/teacher/StudentProfile";
import StudentReports from "../../components/teacher/StudentReports";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";

function Student() {
  const { teacherProfiles } = useTeacherProfilesContext();
  const [student, setStudent] = useState(null);
  const params = useParams();
  const [teacherCampusProfile, setcampusProfile] = useState(null);
  const campusId = params.caid;
  // const classId = params.clid;
  const studentId = params.stid;
  const [reports, setReports] = useState("");
  const [teacherClassProfile, setClassProfile] = useState(null);
  const [school, setSchool] = useState(null);

  document.title = `${student?.user?.first_name || ''} ${student?.user?.last_name || 'Student'} - SchoolMummy`

  useEffect(() => {
    if (teacherClassProfile) {
      setStudent(
        (_) =>
          teacherClassProfile.students.filter((student) => student.id == studentId)[0]
      );
    }
  }, [teacherClassProfile]);

    useEffect(() => {
      if (teacherCampusProfile) {
        setSchool(()=>teacherCampusProfile.school)
        setClassProfile(
          (_) =>
            teacherCampusProfile.teacher_class_profiles?.filter(
              (teacherClassProfile) => teacherClassProfile.students.filter((student,_)=>student.id ==studentId)
            )[0]
        );
      }
    }, [teacherCampusProfile]);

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
          teacherProfiles.teacher_campus_profiles.filter(
            (teacherCampusProfile) => teacherCampusProfile.campus.id == campusId
          )[0]
      );
    }
  }, [teacherProfiles]);

  const [activeTab, setActiveTab] = useState('profile');
  const data = [
    {
      label: "Profile",
      value: "profile",
      content: student ? (
        <StudentProfile studentProfile={student} school={school} teacher_is_admin = {teacherCampusProfile.is_admin} />
      ) : (
        <CircularLoading />
      ),
    },
    {
      label: "Reports",
      value: "reports",
      content: reports != null ? reports.length ? <StudentReports reports={reports} studentProfile={student}/> :<p>No reports to show</p> : <CircularLoading />,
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
