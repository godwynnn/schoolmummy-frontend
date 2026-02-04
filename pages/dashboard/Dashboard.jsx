import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useClassroomContext } from "../../contexts/sms/schools/ClassroomsContext";
import { useStudentSchoolsContext } from "../../contexts/student/StudentSchoolsContext";
import { useTeacherSchoolProfilesContext } from "../../contexts/teacher/TeacherSchoolProfilesContext";
import { useUserContext } from "../../contexts/UserContext";
import StudentClassroomCard from "../students/components/ClassroomCard";
import SchoolCard from "../students/components/SchoolCard";
import ClassroomCard from "../teacher/classroom/components/ClassroomCard";
import TeacherSchoolCard from "../teacher/components/SchoolCard";

function Dashboard() {
  const { classrooms } = useClassroomContext();
  const { setIsLoading } = useLoadingContext();

  const { user } = useUserContext();
  const { studentSchoolProfiles } = useStudentSchoolsContext();
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (user == null) setIsLoading(() => true);
    else if (!user) {
      setIsLoading(() => false);
      navigate(`/auth/login?next=/dashboard`);
    } else {
      setIsLoading(() => false);
    }
  }, [user]);
  // useEffect(()=>{
  //   getSchools()
  // },[])
  document.title = "Dashboard - SchoolMummy";
  return (
    <div className="md:p-5 p-3">
      <div className="">
        <span className="text-2xl font-semibold">Dashboard</span>
      </div>

      <div className="border p-5 mt-10 border-neutral-200 rounded-xl ">
        <div className=" flex justify-between">
          <span className="rounded-full p-1 bg-blue-50 px-3 font-medium text-xs">
            Your Classrooms
          </span>
        </div>
        <div className="mt-10 w-full">
          {classrooms != null ? (
            classrooms.length ? (
              <div className="grid md:grid-cols-2 gap-2">
                <>
                  {classrooms
                    .slice(0, 2)
                    ?.map((classroom, index) =>
                      classroom.user.id == user.id ? (
                        <ClassroomCard
                          classroom={classroom}
                          key={classroom.id}
                        />
                      ) : (
                        <StudentClassroomCard
                          classroom={classroom}
                          key={classroom.id}
                        />
                      ),
                    )}
                </>
              </div>
            ) : (
              <div>
                <p>You have not created nor joined any classroom yet</p>
              </div>
            )
          ) : (
            <CircularLoading />
          )}
        </div>
      </div>

      <div className="border p-5 mt-10 border-neutral-200 rounded-xl ">
        <div className=" flex justify-between">
          <span className="rounded-full p-1 bg-blue-50 px-3 font-medium text-xs">
            Your schools
          </span>
        </div>
        <div className="mt-10 w-full">
          {teacherSchoolProfiles != null && studentSchoolProfiles != null ? (
            studentSchoolProfiles.length || teacherSchoolProfiles.length ? (
              <>
                <div className="grid md:grid-cols-2  gap-5 mt-10">
                  {studentSchoolProfiles.map((p, index) => (
                    <SchoolCard profile={p} key={p?.id} />
                  ))}

                  {teacherSchoolProfiles.slice(0, 2).map((tsp) => (
                    <TeacherSchoolCard school={tsp.school} key={tsp?.id} />
                  ))}
                </div>
              </>
            ) : (
              <div className="mt-5 p-10 rounded-2xl border border-neutral-200 text-center">
                <p className="text-xs">
                  You have not been added to any school yet. Check with your
                  school(s).
                </p>
              </div>
            )
          ) : (
            <CircularLoading />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
