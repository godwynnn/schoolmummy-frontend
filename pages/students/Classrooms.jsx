import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useUserContext } from "../../contexts/UserContext";
import { submitRequest } from "../../utils/submitRequest";
import ClassroomCard from "../classroom/components/ClassRoomCard";

function Classrooms() {
  const [classroooms, setClassrooms] = useState(null);
  const { isLoading, setIsLoading } = useLoadingContext();
  const {user}=useUserContext()
  // Fetch classrooms
  useEffect(() => {
    submitRequest({
      url: "/classroom/classrooms",
      method: "GET",
      setIsLoading,
      onSuccess: (response) => {
        setClassrooms(()=>response.classrooms);

      },
      onError: (err) => {
        toast.error(err?.error || "Failed to load classrooms");
      },
    });
  }, []);

  return (
    <section className="p-2">
      <div className="container pb-3 ">
        <span className="text-gray-600 font-semibold">E-Classrooms</span>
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
                  Hi <b>{user.first_name}</b>, <br /> you have not created any
                  classroom yet. <br />
                </p>
                <Button text={'Create classroom'} to={'/e-classrooms/create'} />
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
