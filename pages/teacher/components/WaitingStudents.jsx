import { Button } from "flowbite-react";
import { UserCheck2, X } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import SearchInput from "../../../components/SearchInput";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { submitRequest } from "../../../utils/submitRequest";
import WaitingStudentItem from "./WaitingStudentItem";

export default function WaitingStudents({
  studentProfiles,
  classProfile,
  setStudentProfiles,
}) {
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState(studentProfiles);
  const [filteredStudentsData, setFilteredStudentsData] = useState([]);
    const {setIsLoading} = useLoadingContext()
  useEffect(() => {
    studentProfiles && setFilteredStudents(()=>studentProfiles);
  }, [studentProfiles]);

  useEffect(() => {
    filteredStudentsData &&
      setFilteredStudents(
        studentProfiles?.filter((ssp) =>
          filteredStudentsData.map((ftd) => ftd.id).includes(ssp.user.id)
        )
      );
  }, [filteredStudentsData, studentProfiles]);



  const acceptStudents = (action) => {
    submitRequest({
      url: "/teacher/school/class/student/accept",
      method: "POST",
      data: {
        action: action,
        student_ids: selectedStudents,
        school_id: classProfile.school.id,
      },
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          toast.success(`Students ${action}ed`);
          setStudentProfiles((prev) =>
            prev.filter((sps) => !selectedStudents.includes(sps.user.id))
          );
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      },
      onError: (res) => {
        toast.error(res.error || "An error occured. Try again later");
      },
    });
  };
  return (
    <div className="relative p-2  min-h-screen">
      {selectedStudents.length || studentProfiles?.length ? (
        <div className="h-15">
          {selectedStudents.length ? (
            <div
              className={`p-1 rounded-full bg-gray-100 flex items-center gap-4`}
            >
              <div className="flex items-center">
                <Button
                  outline
                  className="cursor-pointer border-0 hover:bg-gray-200 hover:text-black h-8 w-8 rounded-full p-0"
                >
                  <X
                    size={20}
                    onClick={() => setSelectedStudents(0)}
                    className="text-gray-600 font-bold"
                  />
                </Button>

                <p className="font-medium text-sm">
                  {selectedStudents.length} selected
                </p>
              </div>
              <div className="relative ">
                <Button
                  outline
                  className="cursor-pointer border-0 group hover:bg-gray-200 hover:text-black h-8 w-8 rounded-full p-0"
                >
                  <UserCheck2
                    size={20}
                    onClick={() => acceptStudents("accept")}
                    className="text-gray-600"
                  />
                  <p className="absolute top-10 w-max hidden bg-gray-900 text-gray-200 text-xs p-2 rounded-md group-hover:block">
                    Accept {selectedStudents.length} student
                    {selectedStudents.length > 1 && "s"}
                  </p>
                </Button>
              </div>
              <div className="relative ">
                <Button
                  outline
                  className="cursor-pointer border-0 group hover:bg-gray-200 hover:text-black h-8 w-8 rounded-full p-0"
                >
                 
                </Button>
              </div>
              <div></div>
            </div>
          ) : studentProfiles?.length ? (
            <div className="flex justify-center">
              <SearchInput
                data={studentProfiles.map((student, _) => ({
                  ...student.user,
                }))}
                setter={setFilteredStudentsData}
                attributes={["first_name", "last_name"]}
                placeholder={"Enter Student name to search"}
              />
            </div>
          ) : (
            ""
          )}
        </div>
      ) : (
        ""
      )}

      {studentProfiles != null ? (
        studentProfiles?.length ? (
          <div className="mt-5">
            {filteredStudents?.map((student) => (
              <WaitingStudentItem
                setStudentProfiles={setStudentProfiles}
                key={student.user.id}
                studentProfile={student}
                setSelectedStudents={setSelectedStudents}
                selectedStudents={selectedStudents}
              />
            ))}
          </div>
        ) : (
          <p className="text-sm text-center">No students for now</p>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}
