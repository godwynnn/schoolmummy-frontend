import { Link } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useClassroomContext } from "../../contexts/sms/schools/ClassroomsContext";
import { useStudentSchoolsContext } from "../../contexts/student/StudentSchoolsContext";
import { useUserContext } from "../../contexts/UserContext";
import ClassroomCard from "../../pages/students/components/ClassRoomCard";
import SchoolCard from "./components/SchoolCard";

function Dashboard() {
  const { classrooms } = useClassroomContext();
  const { user } = useUserContext();
  const { studentSchoolProfiles } = useStudentSchoolsContext();

  // useEffect(()=>{
  //   getSchools()
  // },[])
  document.title = "Dashboard - SchoolMummy";
  return (
    <div className="">
      <div className="">
        <p className="text-sm font-semibold">Overview</p>
      </div>

      <div className="border p-5 mt-10 border-neutral-200 rounded-xl ">
        <div className=" flex justify-between">
          <span className="rounded-full p-1 bg-blue-50 px-3 font-medium text-xs">
            Your Classrooms
          </span>
          <Link
            to={"/studentarea/classrooms"}
            className="text-black hover:bg-gray-100 px-2 flex items-center justify-center rounded-full text-xs p-1"
          >
            See all
          </Link>
        </div>
        <div className="mt-10 w-full">
          {classrooms != null ? (
            classrooms.filter((clr) => clr.user.id != user.id).length ? (
              <div className="grid md:grid-cols-2 gap-2">
                <>
                  {classrooms
                    .filter((clr) => clr.user.id != user.id)
                    .slice(0, 2)
                    ?.map((classroom, index) => (
                      <ClassroomCard classroom={classroom} key={classroom.id} />
                    ))}
                </>
              </div>
            ) : (
              <div>
                <p className="text-xs text-center">
                  You have not joined any classroom yet
                </p>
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
          <Link
            to={"/studentarea/schools"}
            className="text-black hover:bg-gray-100 px-2 flex items-center justify-center rounded-full text-xs p-1"
          >
            See all
          </Link>
        </div>
        <div className="mt-10 w-full">
          {studentSchoolProfiles != null ? (
            studentSchoolProfiles?.length > 0 ? (
              <div>
                <div className="grid md:grid-cols-2  gap-5 mt-10">
                  {studentSchoolProfiles.map((p, index) => (
                    <SchoolCard profile={p} key={p?.id} />
                  ))}
                </div>
              </div>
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
