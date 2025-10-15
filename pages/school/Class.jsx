import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import CircularLoading from "../../components/CircularLoading";
import InfoCard from "../../components/InfoCard";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { useUserContext } from "../../contexts/UserContext";
import { GET } from "../../utils/request";
import AdminClassUI from "./AdminClassUI";
import TeacherClassUI from "./TeacherClassUI";

function Class() {
  const { ref, width, height } = useResizeObserver();
  const { user } = useUserContext();

  const [campus, setCampus] = useState(null);
  const [classProfile, setClassProfile] = useState(null);
  const [classStudents, setClassStudents] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  const classId = params.clid;
  const { schoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const [teacherCampusProfile, setTeacherCampusProfile] = useState(null);

  document.title = `${classProfile?.class?.name} - SchoolMummy`;

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(() => schoolProfiles.find((s) => s?.id == schoolId) || null);
    }
  }, [schoolProfiles, schoolId]);

  useEffect(() => {
    if (school) {
      setTeacherCampusProfile(
        () =>
          school.teacher_campus_profiles.find(
            (p) => p.user.id == user.id && p.campus == campusId
          ) || ""
      );
    }
  }, [school]);

  useEffect(() => {
    if (school) {
      setCampus((school.campuses || []).find((c) => c.id == campusId) || null);
    }
  }, [school, campusId]);

  useEffect(() => {
    if (campusId && schoolId && classId) {
      GET({
        url: "/academy/class-profile",
        params: {
          campus_id: campusId,
          school_id: schoolId,
          class_id: classId,
        },
      }).then((response) => {
        if (response.profiles) {
          setClassProfile(() => response.profiles);
        } else if (response.error) {
        }
      });
    }
  }, [campusId, schoolId, classId]);

  useEffect(() => {
    if (classProfile) {
      setClassStudents((_) =>
        classProfile.students.filter(
          (student) => student.current_class.id == classId
        )
      );
    }
  }, [classProfile]);

  return (
    <div className="relative" ref={ref}>
      <div className="container pb-3  p-2">
        <span className="text-gray-600">Class</span>
        <p className="">
          <span className="font-semibold">{classProfile?.class?.name}</span> -{" "}
          {campus?.name}
        </p>
        <p className="text-xs text-gray-600"> {school?.name}</p>
      </div>
      {school ? (
        !school.unpaid_invoices ? (
          school.user.id == user.id || teacherCampusProfile?.is_admin ? (
            <AdminClassUI campus={campus} school={school} classProfile={classProfile} classStudents={classStudents}  />
          ) : teacherCampusProfile ? (
             <TeacherClassUI campus={campus} school={school} classProfile={classProfile} classStudents={classStudents}  />
          ) : (
            <p className="p-2">You do not have access to this campus</p>
          )
        ) : (
          <InfoCard
            status={"warning"}
            message={
              "Hello there!, it seems this school's subscription has expired. Kindly check with an Administrator and try again."
            }
          />
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default Class;
