import React, { useEffect, useState } from "react";
import LinkButton from "../LinkButton";
import { ArrowRightIcon, XMarkIcon } from "@heroicons/react/20/solid";
import Button from "../Button";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useNavigate } from "react-router-dom";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function TeacherProfile({ teacher, school,campus_id }) {
  const { setTeacherProfiles } = useTeacherProfilesContext()
  const { isLoading, setIsLoading } = useLoadingContext();
  const [teacherClasses, setTeacherClasses] = useState([]);
  const [teacherSubjects, setTeacherSubjects] = useState([]);
  const { confirmStatus, setConfirmStatus } = useConfirmContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (teacher) {
      if (teacher.class_profiles.length > 0) {
        let classesList = [];
        for (let i = 0; i < teacher.class_profiles.length; i++) {
          classesList.push(
            `${teacher.class_profiles[i].class.section.name} ${teacher.class_profiles[i].class.index}`
          );
        }
        setTeacherClasses((current) => classesList);
      }
    }
  }, [teacher]);

  useEffect(() => {
    if (teacher) {
      if (teacher.class_profiles?.length > 0) {
        let subjectsList = [];
        for (let i = 0; i < teacher.class_profiles?.length; i++) {
          for (let s = 0; s < teacher.class_profiles[i].subjects.length; s++) {
            subjectsList.push(`${teacher.class_profiles[i].subjects[s].name}`);
          }
        }
        setTeacherSubjects((current) => subjectsList);
      }
    }
  }, [teacher]);

  const removeTeacherFromSchool = () => {
    setIsLoading(() => true);
    POST({
      url: "/teacher/remove",
      body: { teacher_id: teacher.teacher,  campus_id: campus_id,school_id:school.id },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Teacher removed successfully");
          setTeacherProfiles((current) => response.profiles);
          navigate(`/sms/teacher/campus/${school.id}/${campus_id}`);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };
  return (
    <>
      <div className="w-full text-xs">
        {teacher.avatar ? (
          <img
            className="md:w-20 md:h-20 h-16 w-16 mx-auto rounded-full"
            src={ENDPOINT + teacher.avatar}
            alt={teacher.user.first_name}
          />
        ) : (
          <div className="md:w-16 md:h-16 h-16 w-16 rounded-full mx-auto bg-green-200 items-center justify-center flex">
            <span className="text-4xl">{teacher?.user?.first_name[0]}</span>
          </div>
        )}

        <h2 className="text-center sm:text-2xl font-semibold mt-3">
          {" "}
          {teacher.user.first_name} {teacher.user.last_name}
        </h2>
        <p className="text-center text-gray-600 mt-1">
          {" "}
          {teacher.current_class?.section.name} {teacher.current_class?.index}
        </p>
        <div className=" flex flex-col gap-3 capitalize mt-5">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold bg-blue-50 text-sm rounded-md p-1 px-2">
              Personal Information
            </p>
          </div>
          <div className="p-2">
            <div className="flex flex-wrap gap-5">
              <p className="font-semibold">Gender:</p> <p>{teacher?.gender}</p>
            </div>
            <div className="flex flex-wrap gap-5">
              <p className="font-semibold">Email address:</p>{" "}
              <p className=" normal-case">{teacher?.email}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 capitalize mt-5">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold bg-blue-50 text-sm rounded-md p-1 px-2">
              School Profile
            </p>
          </div>
          <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
            <div className="flex flex-wrap gap-5">
              <span className="font-semibold"> Classes:</span>{" "}
              <span>
                {teacher.class_profiles?.length
                  ? teacherClasses.join(", ")
                  : "Not assigned"}
              </span>
            </div>
            <LinkButton
              to={`/sms/teacher/assign/class/${campus_id}/${teacher.teacher}`}
              text={
                teacher.class_profiles?.length
                  ? "Change Classes"
                  : "Assign Classes"
              }
              className={"py-1 mt-5"}
            />
          </div>
          <div className="bg-gray-100 p-3 rounded-lg">
            <div className="flex flex-wrap gap-5">
              <span className="font-semibold"> Subjects:</span>{" "}
              <span>
                {teacherSubjects?.length
                  ? teacherSubjects.join(", ")
                  : "Not assigned"}
              </span>
            </div>

            <LinkButton
              to={`/sms/teacher/assign/subject/${campus_id}/${teacher.teacher}`}
              text={
                teacherSubjects?.length ? "Change Subjects" : "Assign Subjects"
              }
              className={"py-1 mt-5"}
            />
          </div>
        </div>
        <div className="rounded-3xl flex flex-col gap-3 mt-5">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold bg-blue-50 text-sm rounded-md p-1 px-2">
              Access and Privileges
            </p>
          </div>
          <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
            <div className="flex flex-wrap gap-5">
              <span className="font-semibold"> Administrator</span>
            </div>
            {teacher.is_admin ? (
              <>
                <p>This Teacher is an Administrator for this campus</p>
              </>
            ) : (
              <p>This Teacher does not have any Administrator privilege</p>
            )}
          </div>
          <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
            <div className="flex flex-wrap gap-5">
              <span className="font-semibold text-red-600">
                {" "}
                Remove Teacher From School
              </span>
            </div>
            <p className="p-1 bg-amber-300 px-2 text-sm mt-2">
              Removing this Teacher will remove his/her profile from your school
              and campuses
            </p>
            <div className="flex flex-wrap mt-5">
              <Button
                onClick={() =>
                  setConfirmStatus(() => ({
                    onAccept: removeTeacherFromSchool,
                    isOpen: true,
                    title: "Are you sure you want to remove this teacher?",
                    message: (
                      <p>
                        This teacher will be removed from{" "}
                        <strong>{school.name}</strong>
                      </p>
                    ),
                    status: "danger",
                  }))
                }
                icon={<XMarkIcon width={18} />}
                className={
                  "hover:bg-red-500 bg-transparent text-red-500 border-2 border-red-500"
                }
                textColor={"hover:text-white text-red-500"}
                text={"Remove Teacher"}
              ></Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TeacherProfile;
