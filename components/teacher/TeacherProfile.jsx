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
import InfoCard from "../InfoCard";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function TeacherProfile({ teacherCampusProfile, school }) {
  const { setIsLoading } = useLoadingContext();
  const [teacher, setTeacher] = useState(null);
  const [teacherSubjects, setTeacherSubjects] = useState(null);
  const [teacherAdminCampuses, setTeacherAdminCampuses] = useState(null);
  const [teacherClassProfiles, setTeacherClassProfiles] = useState(null);
  const { confirmStatus, setConfirmStatus } = useConfirmContext();
  const navigate = useNavigate();
  console.log(teacher)

  useEffect(() => {
    if (teacherCampusProfile) {
      setTeacher((current) => teacherCampusProfile.teacher);
    }
  }, [teacherCampusProfile]);

  useEffect(() => {
    if (teacherCampusProfile) {
      if (teacherCampusProfile.class_profiles.length > 0) {
        setTeacherClassProfiles(
          (current) => teacherCampusProfile.class_profiles
        );
      }
    }
  }, [teacherCampusProfile]);

  useEffect(() => {
    let teacherClassSubjects = [];
    for (let i = 0; i < teacherClassProfiles?.length; i++) {
      const classProfile = teacherClassProfiles[i];
      if (classProfile.subjects) {
        for (let j = 0; j < classProfile.subjects.length; j++) {
          const subject = classProfile.subjects[j];
          if (!teacherClassSubjects.find((classSubjet)=>classSubjet == subject.name)) teacherClassSubjects.push(subject.name);
        }
      }
    }
    if (teacherClassProfiles) {
      setTeacherSubjects((current) => teacherClassSubjects);
    }
  }, [teacherClassProfiles]);

  const removeTeacherFromSchool = () => {
    setIsLoading(() => true);
    POST({
      url: "/teacher/remove",
      body: { teacher_id: teacher.id, school_id: school.id, campus_id:teacherCampusProfile.campus.id },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Teacher removed successfully");
          navigate(`/sms/teacher/campus/${school.id}/${teacherCampusProfile.campus.id}`);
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
              <LinkButton
                text={"Professional Profile"}
                to={`/${teacher.user.username}`}
              />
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

            <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
              <div className="flex flex-wrap gap-5">
                <span className="font-semibold"> Classes:</span>{" "}
                <span>
                  {teacherCampusProfile.class_profiles?.length
                    ? teacherCampusProfile.class_profiles
                        .map(
                          (class_profile, _) =>
                            `${class_profile.class.section.name} ${class_profile.class.index}`
                        )
                        .join(", ")
                    : "Not assigned"}
                </span>
              </div>
              {teacherCampusProfile ? (
                <div className={"py-1 mt-5"}>
                  <LinkButton
                    to={`/sms/teacher/assign/class/${teacherCampusProfile.campus.id}/${teacher.id}`}
                    text={
                      teacherCampusProfile.class_profiles?.length
                        ? "Change Classes"
                        : "Assign Classes"
                    }
                    className={"py-1 mt-5"}
                  />
                </div>
              ) : (
                <div className="mt-5">
                  <InfoCard
                    status={"warning"}
                    message={
                      " To assign class, use the button above to assign campus first"
                    }
                  />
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
              <div className={"py-1 mt-5"}>
                <LinkButton
                  to={`/sms/teacher/assign/subject/${teacherCampusProfile.campus.id}/${teacher.id}`}
                  text={
                    teacherSubjects?.length
                      ? "Change Subjects"
                      : "Assign Subjects"
                  }
                  className={"py-1 mt-5"}
                />
              </div>
            </div>
          </div>
          <div className="rounded-3xl flex flex-col gap-3 mt-5">
            <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
              <p className="font-semibold md:text-lg">Access and Privileges</p>
            </div>
            {/* <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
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
                      <div key={campus.campus.id} className="items-center">
                        <span className="text-xs text-white rounded-full bg-black px-2 py-1 leading-none flex items-center">
                          {campus.campus.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p>This Teacher does not have any Administrator privilege</p>
              )}
              {
                <div className={"py-1 mt-5"}>
                  <LinkButton
                    to={`/sms/teacher/make-campus-admin/${school.id}/${teacher.id}`}
                    text={`${
                      teacherAdminCampuses?.length > 0
                        ? "Change Admin privilege"
                        : "Add Admin privilege"
                    }`}
                  />
                </div>
              }
            </div> */}
            <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
              <div className="flex flex-wrap gap-5">
                <span className="font-semibold text-red-600">
                  {" "}
                  Remove Teacher From School
                </span>
              </div>
              <InfoCard
                status={"warning"}
                message={
                  " Removing this Teacher will permanently remove his/her profile from your school and campuses. This action cannot be undone"
                }
              />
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
