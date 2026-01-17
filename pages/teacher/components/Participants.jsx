import { Button } from "flowbite-react";
import { ArrowDown10, ArrowUp10, Info, X } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CircularLoading from "../../../components/CircularLoading";
import SearchInput from "../../../components/SearchInput";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";
import Participant from "./Participant";
import WaitingStudents from "./WaitingStudents";

function Participants({ classProfile, schoolProfile, studentProfiles, setStudentProfiles }) {
  const { user } = useUserContext();
  // const [studentProfiles, setStudentProfiles] = useState(null);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const { setIsLoading } = useLoadingContext();
  const [waitingStudents, setWaitingStudents] = useState(null);
  const { setModalStatus } = useModalContext();

  // const getStudents = async () => {
  //   submitRequest({
  //     url: "/teacher/school/class/students",
  //     params: {
  //       school_id: schoolProfile.school.id,
  //       school_class_id: classProfile.school_class.id,
  //     },
  //     method: "GET",
  //     onSuccess: (res) => {
  //       if (res.status == "success") {
  //         setStudentProfiles(() =>
  //           res.profiles.filter((p) => !p.awaiting_acceptance)
  //         );
  //         setWaitingStudents(() =>
  //           res.profiles.filter((p) => p.awaiting_acceptance)
  //         );
  //       }
  //     },
  //     onError: () => {
  //       setStudentProfiles(() => "");
  //       setWaitingStudents(() => "");
  //     },
  //   });
  // };

  const promoteDemoteStudent = (action) => {
    submitRequest({
      url: "/teacher/school/class/student/promote-demote",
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
  // useEffect(() => {
  //   if (classProfile) {
  //     getStudents();
  //   }
  // }, [classProfile]);

  const [filteredStudents, setFilteredStudents] = useState([]);

  const [filteredStudentsData, setFilteredStudentsData] = useState([]);

  useEffect(() => {
    studentProfiles && setFilteredStudents(studentProfiles);
  }, [studentProfiles]);

  useEffect(() => {
    filteredStudentsData &&
      setFilteredStudents(
        studentProfiles?.filter((ssp) =>
          filteredStudentsData.map((ftd) => ftd.id).includes(ssp.user.id)
        )
      );
  }, [filteredStudentsData]);
  return (
    <div className="">
                        <div>
                    <p className="font-semibold text-xl ">Students</p>
                  </div>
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
                    onClick={() => setSelectedStudents([])}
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
                  <ArrowUp10
                    size={20}
                    onClick={() => promoteDemoteStudent("promote")}
                    className="text-gray-600"
                  />
                  <p className="absolute top-10 w-max hidden bg-gray-900 text-gray-200 text-xs p-2 rounded-md group-hover:block">
                    Promote {selectedStudents.length} student
                    {selectedStudents.length > 1 && "s"}
                  </p>
                </Button>
              </div>
              <div className="relative ">
                <Button
                  outline
                  className="cursor-pointer border-0 group hover:bg-gray-200 hover:text-black h-8 w-8 rounded-full p-0"
                >
                  <ArrowDown10
                    size={20}
                    onClick={() => promoteDemoteStudent("demote")}
                    className="text-gray-600"
                  />
                  <p className="absolute top-10 w-max hidden bg-gray-900 text-gray-200 text-xs p-2 rounded-md group-hover:block">
                    Demote student{selectedStudents.length > 1 && "s"}
                  </p>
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
      {waitingStudents?.length ? (
        <div
          onClick={() =>
            setModalStatus(() => ({
              isOpen: true,
              content: (
                <WaitingStudents
                  classProfile={classProfile}
                  studentProfiles={waitingStudents}
                  setStudentProfiles={setWaitingStudents}
                />
              ),
              title: `Students Awaiting Acceptance`,
            }))
          }
          className="p-2 rounded-lg bg-teal-50 text-xs text-center hover:bg-teal-100 cursor-pointer py-3"
        >
          <p className="text-teal-800 text-center">
            <Info size={15} className="inline" /> You have
            <b>
              {" "}
              {waitingStudents.length} student
              {waitingStudents.length > 1 && "s"}{" "}
            </b>
            waiting to be accepted. Click to take action
          </p>
        </div>
      ) : ''}
      {studentProfiles != null ? (
        filteredStudents?.length ? (
          <div className="mt-5">
            {filteredStudents?.map((student) => (
              <Participant
                setStudentProfiles={setStudentProfiles}
                showMenu={true}
                key={student.user.id}
                classProfile={classProfile}
                schoolProfile={schoolProfile}
                profile={student}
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

export default Participants;
