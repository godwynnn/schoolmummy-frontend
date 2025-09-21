import React, { useEffect, useState } from "react";
import CircularLoading from "../../../components/CircularLoading";
import ClassroomCard from "../components/ClassRoomCard";
import { submitRequest } from "../../../utils/submitRequest";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import toastMessage from "../../../utils/toast";
import { useUserContext } from "../../../contexts/UserContext";
import Button from "../../../components/Button";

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
        toastMessage("error", err?.error || "Failed to load classrooms");
      },
    });
  }, []);

  return (
    <section className="md:p-5 p-2">
      <div className="container pb-3 ">
        <span className="text-2xl font-semibold">E-Classrooms</span>
      </div>
      <div className="mt-10">
        <div className="mt-10 w-full">
          {classroooms != null ? (
           classroooms?.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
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
