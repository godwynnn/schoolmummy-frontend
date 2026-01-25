import { Link } from "react-router-dom";
import CircularLoading from "../../../components/CircularLoading";
import { useClassroomContext } from "../../../contexts/sms/schools/ClassroomsContext";
import { useSchoolsContext } from "../../../contexts/sms/schools/SchoolsContext";
import { useUserContext } from "../../../contexts/UserContext";
import SchoolCard from "../../sms/components/SchoolCard";
import ClassroomCard from "../../teacher/classroom/components/ClassRoomCard";

export default function BusinessDashboard() {
  const { classrooms } = useClassroomContext();
  const { schools } = useSchoolsContext();
  const { user } = useUserContext();

  // useEffect(()=>{
  //   getSchools()
  // },[])
  document.title = "Business Dashboard - SchoolMummy";
  return (
    <div className="md:p-5 p-3">
      <div className="">
        <span className="text-2xl font-semibold">Dashboard</span>
      </div>

      <div className="border p-2 mt-10 border-neutral-200 rounded-xl ">
        <div className=" flex justify-between">
          <span className="rounded-lg p-1  px-3 font-medium text-xs">
            Your Classrooms
          </span>
          <Link
            to={"/teacherworkspace/classrooms"}
            className="text-black hover:bg-gray-100 px-2 flex items-center justify-center rounded-full text-xs p-1"
          >
            See all
          </Link>
        </div>
        <div className="mt-10 w-full">
          {classrooms != null ? (
            classrooms.filter((clr) => clr.user.id == user.id).length ? (
              <div className="grid md:grid-cols-2 gap-2">
                <>
                  {classrooms
                    .filter((clr) => clr.user.id == user.id)
                    .slice(0, 2)
                    ?.map((classroom, index) => (
                      <ClassroomCard classroom={classroom} key={classroom.id} />
                    ))}
                </>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-sm">
                  You have not created any classroom yet
                </p>
              </div>
            )
          ) : (
            <CircularLoading />
          )}
        </div>
      </div>

      <div className="border p-2 mt-10 border-neutral-200 rounded-xl ">
        <div className=" flex justify-between">
          <span className="rounded-lg p-1  px-3 font-medium text-xs">
            Your Schools
          </span>
          <Link
            to={"/sms/schools"}
            className="text-black hover:bg-gray-100 px-2 flex items-center justify-center rounded-full text-xs p-1"
          >
            See all
          </Link>
        </div>
        <div className="mt-10 w-full">
          {schools != null ? (
            schools.length ? (
              <div className="grid md:grid-cols-2 gap-2">
                <>
                  {schools.slice(0, 2)?.map((school, index) => (
                    <SchoolCard key={school.id} school={school} />
                  ))}
                </>
              </div>
            ) : (
              <div className="text-sm">
                <p>You have not created nor joined any school yet</p>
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
