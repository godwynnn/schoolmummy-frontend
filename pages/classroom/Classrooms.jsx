import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { submitRequest } from "../../utils/submitRequest";
import ClassCard from "../school/components/ClassCard";

function Classrooms() {
  const [classroooms, setClassrooms] = useState(null);
  const { setIsLoading } = useLoadingContext();
  const [schoolClassroomProfiles, setSchoolClassroomProfiles] = useState(null);
  document.title = "Classrooms - SchoolMummy";
  // Fetch classrooms
  useEffect(() => {
    submitRequest({
      url: "/classroom/classrooms",
      method: "GET",
      setIsLoading,
      onSuccess: (response) => {
        setClassrooms(() => response.e_classrooms);
        setSchoolClassroomProfiles(() => response.school_class_profiles);
      },
      onError: (err) => {
        toast.error(err?.error || "Failed to load classrooms");
      },
    });
  }, []);
  // useEffect(() => {
  //   submitRequest({
  //     url: "/academy/teacher-class-profiles",
  //     method: "GET",
  //     setIsLoading,
  //     onSuccess: (response) => {
  //       setSchoolClassroomProfiles(() => response.profiles);
  //     },
  //     onError: (err) => {
  //       toast.error(err?.error || "Failed to load classrooms");
  //     },
  //   });
  // }, []);

  return (
    <section className="md:p-5 p-2">
      <div className="container pb-3 ">
        <span className="text-gray-600 font-semibold">Classrooms</span>
      </div>
      <div className="flex flex-row justify-end">
        <Button text={"Create e-classroom"} to={"/business/classroom/create"} />
      </div>
      <div className="mt-10">
        <div className="mt-10 w-full">
          {classroooms != null && schoolClassroomProfiles != null ? (
            <div className="grid md:grid-cols-3 gap-2">
              <>
                <>
                  {classroooms?.map((classroom, index) => (
                    <ClassCard isEClass cls={classroom} key={classroom.id} />
                  ))}
                </>
                <>
                  {schoolClassroomProfiles?.map((scp) => (
                    <ClassCard
                      key={scp.id}
                      classProfile={scp}
                      school={scp.school}
                      campus={scp.campus}
                      cls={scp.class}
                    />
                  ))}
                </>
              </>
            </div>
          ) : (
            <CircularLoading />
          )}
        </div>
      </div>
    </section>
  );
}

export default Classrooms;
