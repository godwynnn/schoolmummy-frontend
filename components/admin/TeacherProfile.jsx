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
import { ArrowForwardOutlined, ArrowRightOutlined } from "@mui/icons-material";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function TeacherProfile({ teacherSchoolProfile, school }) {
  const { setIsLoading } = useLoadingContext();
  const { setSchools } = useSchoolsContext();
  const [teacher, setTeacher] = useState(null);
  const [teacherSubjects, setTeacherSubjects] = useState(null);
  const [teacherAdminCampuses, setTeacherAdminCampuses] = useState(null);
  const [schoolCampusProfiles, setSchoolCampusProfiles] = useState(null);
  const [schoolClassProfiles, setSchoolClassProfiles] = useState(null);
  const { confirmStatus, setConfirmStatus } = useConfirmContext();
  const navigate = useNavigate();
  // useEffect(() => {
  //   if (teacher) {
  //     if (teacher.class_profiles.length > 0) {
  //       let classesList = [];
  //       for (let i = 0; i < teacher.class_profiles.length; i++) {
  //         classesList.push(
  //           `${teacher.class_profiles[i].class.section.name} ${teacher.class_profiles[i].class.index}`
  //         );
  //       }
  //       setTeacherClasses((current) => classesList);
  //     }
  //   }
  // }, [teacher]);

  useEffect(() => {
    if (teacherSchoolProfile) {
      setTeacher((current) => teacherSchoolProfile.teacher);
    }
  }, [teacherSchoolProfile]);

  useEffect(() => {
    if (teacherSchoolProfile) {
      if (teacherSchoolProfile.campus_profiles.length > 0) {
        setSchoolCampusProfiles(
          (current) => teacherSchoolProfile.campus_profiles
        );
      }
    }
  }, [teacherSchoolProfile]);

  useEffect(() => {
    if (teacherSchoolProfile) {
      if (teacherSchoolProfile.class_profiles.length > 0) {
        setSchoolClassProfiles(
          (current) => teacherSchoolProfile.class_profiles
        );
      }
    }
  }, [teacherSchoolProfile]);

  useEffect(() => {
    if (teacherSchoolProfile) {
      if (teacherSchoolProfile.subjects?.length > 0) {
        setTeacherSubjects((current) => teacherSchoolProfile.subjects);
      }
    }
  }, [teacherSchoolProfile]);

  useEffect(() => {
    if (teacherSchoolProfile) {
      setTeacherAdminCampuses((_) =>
        teacherSchoolProfile.campus_profiles.filter((campus) => campus.is_admin)
      );
    }
  }, [teacherSchoolProfile]);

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
          navigate(`/sms/admin/school/${school.id}`);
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
      {teacher && school ? (
        <div className="w-full text-xs">
          <div>
          {teacher.user.avatar ? (
            <img
              className="md:w-20 md:h-20 h-16 w-16 mx-auto rounded-full"
              src={ENDPOINT + teacher.user.avatar}
              alt={teacher.user.first_name}
            />
          ) : (
            <div className="md:w-16 md:h-16 h-16 w-16 rounded-full mx-auto bg-green-200 items-center justify-center flex">
              <span className="text-4xl">{teacher?.user?.first_name[0]}</span>
            </div>
          )}

          <p className="text-center text-lg md:text-2xl font-semibold mt-3">
            {" "}
            {teacher.user.first_name} {teacher.user.last_name}
          </p>
          <div className="text-center">
            <LinkButton text={'View Professional Profile'} to={`/${teacher.user.username}`} />
          </div>
          </div>
          <div className=" flex flex-col gap-3 capitalize mt-5">
            <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
              <p className="font-semibold md:text-lg">Personal Information</p>
            </div>
            <div className="p-2">
              <div className="flex flex-wrap gap-5">
                <p className="font-semibold">Gender:</p>{" "}
                <p>{teacher?.user.gender}</p>
              </div>
              {/* <div className="flex flex-wrap gap-5">
                <p className="font-semibold">Email address:</p>{" "}
                <p className=" normal-case">{teacher?.email}</p>
              </div> */}
              {/* <LinkButton to={`/sms/admin/teacher/profile/edit/${teacher.teacher}`} text={"Edit Teacher Profile"} /> */}
            </div>
          </div>

          <div className="flex flex-col gap-3 capitalize mt-5">
            <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
              <p className="font-semibold md:text-lg">School Profile</p>
            </div>

            {/* <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
              <div className="flex flex-wrap gap-5">
                <span className="font-semibold"> School:</span>
                <span>{teacher ? school?.name : "Not assigned"}</span>
              </div>
              {schools.length > 1 && (
                <LinkButton
                  icon={<ArrowForwardOutlined />}
                  to={`/sms/admin/assign/school/${teacher.id}`}
                  text={`${
                    school ? "Transfer to another School" : "Assign School"
                  }`}
                  className={"py-1 mt-5"}
                />
              )}
            </div> */}
            <div className=" bg-gray-100 p-3 rounded-lg">
              <div className="flex flex-wrap gap-5">
                <span className="font-semibold">
                  {" "}
                  {schoolCampusProfiles?.length > 1 ? "Campuses" : "Campus"} :
                </span>{" "}
                <span>
                  {schoolCampusProfiles?.length > 0
                    ? schoolCampusProfiles
                        .map((campus) => campus.campus.name)
                        .join(", ")
                    : "Not assigned"}
                </span>
              </div>
              <LinkButton
                to={`/sms/admin/assign/campus/${school?.id}/${teacher.id}`}
                text={`${
                  schoolCampusProfiles?.length > 0
                    ? "Transfer Teacher"
                    : "Assign Campus"
                }`}
                className={"py-1 mt-5"}
              />
            </div>
            <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
              <div className="flex flex-wrap gap-5">
                <span className="font-semibold"> Classes:</span>{" "}
                <span>
                  {teacherSchoolProfile.campus_profiles?.length
                    ? teacherSchoolProfile.class_profiles
                        .map(
                          (class_profile, _) =>
                            `${class_profile.class.section.name} ${class_profile.class.index}`
                        )
                        .join(", ")
                    : "Not assigned"}
                </span>
              </div>
              {teacherSchoolProfile.campus_profiles?.length > 0 ? (
                <LinkButton
                  to={`/sms/admin/assign/class/${school.id}/${teacher.id}`}
                  text={
                    teacherSchoolProfile.campus_profiles?.length
                      ? "Change Classes"
                      : "Assign Classes"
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
                  {teacherSubjects?.length
                    ? teacherSubjects.join(", ")
                    : "Not assigned"}
                </span>
              </div>

              <LinkButton
                to={`/sms/admin/assign/subject/${school.id}/${teacher.id}`}
                text={
                  teacherSubjects?.length
                    ? "Change Subjects"
                    : "Assign Subjects"
                }
                className={"py-1 mt-5"}
              />
            </div>
          </div>
          <div className="rounded-3xl flex flex-col gap-3 mt-5">
            <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
              <p className="font-semibold md:text-lg">Access and Privileges</p>
            </div>
            <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
              <div className="flex flex-wrap gap-5">
                <span className="font-semibold"> Administrator</span>
              </div>
              {teacherAdminCampuses?.length > 0 ? (
                <>
                  <p>
                    This Teacher is an Administrator for the following
                    campus(es)
                  </p>

                  <div className="flex flex-row flex-wrap gap-1 leading-none">
                    {teacherAdminCampuses.map((campus, _) => (
                      <span className="text-xs leading-none text-white rounded-full bg-black px-2 py-1 leading-none flex items-center">
                        {campus.campus.name}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <p>This Teacher does not have any Administrator privilege</p>
              )}
              {
                <LinkButton
                  to={`/sms/admin/make-campus-admin/${school.id}/${teacher.id}`}
                  text={`${
                    teacherAdminCampuses?.length > 0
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
