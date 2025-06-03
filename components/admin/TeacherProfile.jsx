import React, { useEffect, useState } from "react";
import LinkButton from "../LinkButton";
import { ArrowRightIcon, XMarkIcon } from "@heroicons/react/20/solid";
import Button from "../Button";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { POST } from "../../utils/request";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import toastMessage from "../../utils/toast";
import ConfirmDialog from "../ConfirmDialog";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useNavigate } from "react-router-dom";
import CircularLoading from "../CircularLoading";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function TeacherProfile({ teacher, teacherCampuses, school }) {
  const { isLoading, setIsLoading } = useLoadingContext();
  const { schools, setSchools } = useSchoolsContext();
  const [teacherClasses, setTeacherClasses] = useState([]);
  const [teacherSubjects, setTeacherSubjects] = useState([]);
  const [teacherAdminCampuses, setTeacherAdminCampuses] = useState([]);
  const { confirmStatus, setConfirmStatus } = useConfirmContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (teacher) {
      if (teacher.classes.length > 0) {
        let classesList = [];
        for (let i = 0; i < teacher.classes.length; i++) {
          classesList.push(
            `${teacher.classes[i].class.section.name} ${teacher.classes[i].class.index}`
          );
        }
        setTeacherClasses((current) => classesList);
      }
    }
  }, [teacher]);

  useEffect(() => {
    if (teacher) {
      if (teacher.subjects?.length > 0) {
        let subjectsList = [];
        for (let i = 0; i < teacher.subjects?.length; i++) {
          subjectsList.push(`${teacher.subjects[i]}`);
        }
        setTeacherSubjects((current) => subjectsList);
      }
    }
  }, [teacher]);

  useEffect(() => {
    if (teacher) {
      setTeacherAdminCampuses((_) =>
        teacher.campus_profiles.filter((campus) => campus.is_admin)
      );
    }
  }, [teacher]);

  const removeTeacherFromSchool = () => {
    setIsLoading(() => true);
    POST({
      url: "/admin/teacher/remove",
      body: { teacher_id: teacher.teacher, school_id: school.id },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Teacher removed successfully");
          setSchools((current) => response.schools);
          navigate(`/admin/school/${school.id}`);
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
      {teacher && teacherCampuses && school ? (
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
                <p className="font-semibold">Gender:</p>{" "}
                <p>{teacher?.gender}</p>
              </div>
              <div className="flex flex-wrap gap-5">
                <p className="font-semibold">Email address:</p>{" "}
                <p className=" normal-case">{teacher?.email}</p>
              </div>
              {/* <LinkButton to={`/admin/teacher/profile/edit/${teacher.teacher}`} text={"Edit Teacher Profile"} /> */}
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
                <span className="font-semibold"> School:</span>
                <span>{teacher ? school?.name : "Not assigned"}</span>
              </div>
              {schools.length > 1 && (
                <LinkButton
                  icon={<ArrowRightIcon width={18} />}
                  to={`/admin/assign/school/${teacher.teacher}`}
                  text={`${
                    school ? "Transfer to another School" : "Assign School"
                  }`}
                  className={"py-1 mt-5"}
                />
              )}
            </div>
            <div className=" bg-gray-100 p-3 rounded-lg">
              <div className="flex flex-wrap gap-5">
                <span className="font-semibold">
                  {" "}
                  {teacherCampuses?.length > 1 ? "Campuses" : "Campus"} :
                </span>{" "}
                <span>
                  {teacherCampuses?.length > 0
                    ? teacherCampuses
                        .map((campus) => campus.campus.name)
                        .join(", ")
                    : "Not assigned"}
                </span>
              </div>
              <LinkButton
                to={`/admin/assign/campus/${school?.id}/${teacher.teacher}`}
                text={`${
                  teacherCampuses?.length > 0
                    ? "Change Campus"
                    : "Assign Campus"
                }`}
                className={"py-1 mt-5"}
              />
            </div>
            <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
              <div className="flex flex-wrap gap-5">
                <span className="font-semibold"> Classes:</span>{" "}
                <span>
                  {teacher?.classes.length
                    ? teacherClasses.join(", ")
                    : "Not assigned"}
                </span>
              </div>
              {teacher?.campus_profiles.length > 0 ? (
                <LinkButton
                  to={`/admin/assign/class/${teacher.teacher}`}
                  text={
                    teacher.classes.length ? "Change Classes" : "Assign Classes"
                  }
                  className={"py-1 mt-5"}
                />
              ) : (
                <div>
                  <p className="p-2 bg-amber-400 text-sm">
                    To assign class, use the button above to assign campus first
                  </p>
                </div>
              )}
            </div>
            <div className="bg-gray-100 p-3 rounded-lg">
              <div className="flex flex-wrap gap-5">
                <span className="font-semibold"> Subjects:</span>{" "}
                <span>
                  {teacher?.subjects?.length
                    ? teacherSubjects.join(", ")
                    : "Not assigned"}
                </span>
              </div>

              <LinkButton
                to={`/admin/assign/subject/${teacher.teacher}`}
                text={
                  teacher?.subjects?.length
                    ? "Change Subjects"
                    : "Assign Subjects"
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
              {teacherAdminCampuses.length > 0 ? (
                <>
                  <p>
                    This Teacher is an Administrator for the following
                    campus(es)
                  </p>

                  <p>
                    {teacherAdminCampuses
                      .map((campus, _) => campus.campus.name)
                      .join(", ")}
                  </p>
                </>
              ) : (
                <p>This Teacher does not have any Administrator privilege</p>
              )}
              {
                <LinkButton
                  to={`/admin/make-campus-admin/${school.id}/${teacher.teacher}`}
                  text={`${
                    teacherAdminCampuses.length > 0
                      ? "Change Admin privilege"
                      : "Add Admin privilege"
                  }`}
                  className={"py-1 mt-5"}
                />
              }
            </div>
            <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
              <div className="flex flex-wrap gap-5">
                <span className="font-semibold text-red-600">
                  {" "}
                  Remove Teacher From School
                </span>
              </div>
              <p className="p-1 bg-amber-300 px-2 text-sm mt-2">
                Removing this Teacher will remove his/her profile from your
                school and campuses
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
      ) : (
        <CircularLoading />
      )}
    </>
  );
}

export default TeacherProfile;
