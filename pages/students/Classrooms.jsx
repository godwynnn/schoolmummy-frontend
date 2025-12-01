import CircularLoading from "../../components/CircularLoading";
import { useClassroomContext } from "../../contexts/business/school/ClassroomsContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useUserContext } from "../../contexts/UserContext";
import ClassroomCard from "../classroom/components/ClassRoomCard";

function Classrooms() {
  const {classroooms, setClassrooms} = useClassroomContext();
  const { isLoading, setIsLoading } = useLoadingContext();
  const {user}=useUserContext()


  return (
    <section className="p-2">
      <div className="container pb-3 ">
        <span className="text-gray-600 font-semibold">Classrooms</span>
      </div>
      <div className="mt-10">
        <div className="mt-10 w-full">
          {classroooms != null ? (
           classroooms?.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-2 max-w-7xl">
                {classroooms?.map((classroom, index) => (
                  <ClassroomCard classroom={classroom} key={classroom.id} />
                ))}
              </div>
            ) : (
              <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center ">
                <p>
                  Hi <b>{user.first_name}</b>, <br /> you have not been added to any
                  classroom yet. Check with your school(s)<br />
                </p>
              
              </div>
            )
          ) : (
            <CircularLoading />
          )}
        </div>
      </div>
    </section>
  );
}

export default Classrooms;
