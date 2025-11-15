import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import CircularLoading from "../../components/CircularLoading";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import { useUserContext } from "../../contexts/UserContext";
import AdminCampusUI from "./components/AdminCampusUI";
import CampusTools from "./components/CampusTools";
import ClassCard from "./components/ClassCard";
import Students from "./components/Students";
import TeacherCampusUI from "./components/TeacherCampusUI";
import Teachers from "./components/Teachers";

function Campus() {
  const { ref } = useResizeObserver();
  const { schoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
  const [teachers, setTeachers] = useState(null);
  const { user } = useUserContext();
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  const [teacherCampusProfile, setTeacherCampusProfile] = useState(null);

  // load school -> campus -> teachers
  useEffect(() => {
    if (schoolProfiles) {
      setSchool(() => schoolProfiles.find((s) => s.id == schoolId) || null);
    }
  }, [schoolProfiles, schoolId]);

  useEffect(() => {
    if (school) {
      setCampus((school.campuses || []).find((c) => c.id == campusId) || null);
    }
  }, [school, campusId]);

    useEffect(() => {
    if (school) {
      setTeacherCampusProfile(
        () => school.teacher_campus_profiles.find((p) => p.user.id == user.id && p.campus == campusId) || ""
      );
    }
  }, [school]);

  document.title = `${campus ? campus.name : ""} - SchoolMummy`;

  useEffect(() => {
    if (school) {
      setTeachers(
        (school.teacher_school_profiles || []).filter((tsp) =>
          (tsp.teacher_campus_profiles || []).some(
            (profile) => profile.campus == campusId
          )
        ) || []
      );
    }
  }, [school, campusId]);

  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState(""); // empty until data ready
  const [teacherSchoolProfile, setTeacherSchoolProfile] = useState(null);
  // build tab data when we have campus (keeps your styling/content)
  useEffect(() => {
    if (schoolProfiles) {
      setTeacherSchoolProfile(
        () => schoolProfiles.find((s) => s.id == schoolId) || ""
      );
    }
  }, [schoolProfiles, schoolId]);

  // useEffect(() => {
  //   submitRequest({
  //     url: "/academy/campus-profile",
  //     method: "GET",
  //     params: { campus_id: campusId, school_id: schoolId },
  //     onSuccess: (response) => {
  //       setTeacherCampusProfile(() => response.profile);
  //     },
  //     onError: (err) => {
  //       toastMessage("error", err?.error || "Failed to get teacher profiles");
  //     },
  //   });
  // }, []);

  useEffect(() => {
    if (!campus) {
      setData(null);
      return;
    }

    const baseTabs = [
      {
        label: "Classes",
        value: "classes",
        content: (
          <div className="w-full flex flex-wrap flex-row gap-5">
            {teacherCampusProfile != null ? (
              teacherCampusProfile.teacher_class_profiles?.length ? (
                teacherCampusProfile.teacher_class_profiles?.map((teacherClassProfile) => (
                  <ClassCard
                    key={teacherClassProfile.id}
                    schoolProfile={teacherSchoolProfile}
                    teacherCampusProfile={teacherCampusProfile}
                    teacherClassProfile={teacherClassProfile}
                  />
                ))
              ) : (
                <p>No class has been assigned to you. Check with an admin</p>
              )
            ) : (
              <CircularLoading />
            )}
          </div>
        ),
      },
    ];

    if (teacherCampusProfile?.is_admin) {
      baseTabs.push(
        {
          label: "Students",
          value: "students",
          content: <Students campus={campus} students={campus?.students} />,
        },
        {
          label: "Teachers",
          value: "teachers",
          content: (
            <Teachers campus={campus} school={school} teachers={teachers} />
          ),
        },
        {
          label: "Manage",
          value: "manage",
          content: <CampusTools campus={campus} school={school} />,
        }
      );
    }

    setData(baseTabs);
  }, [campus, teachers, school, teacherCampusProfile, teacherSchoolProfile]);

  // Sync URL -> activeTab when the tab list (data) is ready OR location.search changes

  document.title = `${campus?.name || ""} - SchoolMummy`;

  return school != null && campus != null ? (
    <div className="" ref={ref}>
      <div className="md:p-2 p-2">
        <p className="text-gray-600">Campus</p>
        <p className="font-medium text-lg">
          <span className="font-semibold">{campus?.name}</span>
          </p>
        <p className="text-sm text-gray-600">
          {school?.name}
          </p>
      </div>
      {school.user.id == user.id || teacherCampusProfile?.is_admin ? (
        <AdminCampusUI campus={campus} school={school} teacherCampusProfile={teacherCampusProfile} />
      ) : teacherCampusProfile ? (
        <TeacherCampusUI school={school} campus={campus} teacherCampusProfile={teacherCampusProfile} />
      ) : (
        <p className="p-2">You do not have access to this campus</p>
      )}
    </div>
  ) : (
    <CircularLoading />
  );
}

export default Campus;
