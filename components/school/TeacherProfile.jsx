import React, { useEffect, useState } from "react";
import Button from "../Button";
import { ArrowRightIcon, XMarkIcon } from "@heroicons/react/20/solid";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { POST } from "../../utils/request";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import toastMessage from "../../utils/toast";
import ConfirmDialog from "../ConfirmDialog";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useNavigate } from "react-router-dom";
import CircularLoading from "../CircularLoading";
import {
  ArrowForwardOutlined,
  ArrowRightOutlined,
  InfoOutline,
} from "@mui/icons-material";
import InfoCard from "../InfoCard";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function TeacherProfile({ teacherSchoolProfile, school }) {
  const { setIsLoading } = useLoadingContext();
  const [teacher, setTeacher] = useState(null);
  const [teacherSubjects, setTeacherSubjects] = useState(null);
  const [teacherAdminCampuses, setTeacherAdminCampuses] = useState(null);
  const [schoolCampusProfiles, setSchoolCampusProfiles] = useState(null);
  // const [schoolClassProfiles, setSchoolClassProfiles] = useState(null);
  const {setSchoolProfiles } = useSchoolProfilesContext();

  const { setConfirmStatus } = useConfirmContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (teacherSchoolProfile) {
      setTeacher((current) => teacherSchoolProfile);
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

  // useEffect(() => {
  //   if (teacherSchoolProfile) {
  //     if (teacherSchoolProfile.class_profiles.length > 0) {
  //       setSchoolClassProfiles(
  //         (current) => teacherSchoolProfile.class_profiles
  //       );
  //     }
  //   }
  // }, [teacherSchoolProfile]);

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
      url: "/academy/teacher/remove",
      body: { teacher_id: teacher.id, school_id: school.id },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Teacher removed successfully");
          setSchoolProfiles((current) => response.profiles);
          navigate(`/schools/${school.id}`);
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
              <Button
                text={"Professional Profile"}
                to={`/${teacher.user.username}`}
              />
            </div>
          </div>
          <div className=" flex flex-col gap-3 mt-5">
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
              {/* <Button to={`/teacher/profile/edit/${teacher.teacher}`} text={"Edit Teacher Profile"} /> */}
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-5">
            <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
              <p className="font-semibold md:text-lg">School Profile</p>
            </div>

            {/* <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
              <div className="flex flex-wrap gap-5">
                <span className="font-semibold"> School:</span>
                <span>{teacher ? school?.name : "Not assigned"}</span>
              </div>
              {schools.length > 1 && (
                <Button
                  icon={<ArrowForwardOutlined />}
                  to={`/assign/school/${teacher.id}`}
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
              <div className={"py-1 mt-5"}>
                <Button
                  to={`/schools/assign/campus/${school?.id}/${teacher.id}`}
                  text={`${
                    schoolCampusProfiles?.length > 0
                      ? "Transfer Teacher"
                      : "Assign Campus"
                  }`}
                  className={"py-1 mt-5"}
                />
              </div>
            </div>
            <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
              <div className="">
                <p className="font-semibold"> Classes:</p>{" "}
                <p>
                  {teacherSchoolProfile.campus_profiles?.length
                    ? teacherSchoolProfile.class_profiles
                        .map(
                          (class_profile, _) =>
                            `${class_profile.class.section.name} ${class_profile.class.index}`
                        )
                        .join(", ")
                    : "Not assigned"}
                </p>
              </div>
              {teacherSchoolProfile.campus_profiles?.length > 0 ? (
                <div className={"py-1 mt-5"}>
                  <Button
                    to={`/schools/assign/class/${school.id}/${teacher.id}`}
                    text={
                      teacherSchoolProfile.campus_profiles?.length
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
                    message={"Assign a campus first to perform this action"}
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
              {teacherSchoolProfile.campus_profiles.length ? (
                <div className={"py-1 mt-5"}>
                  <Button
                    to={`/schools/assign/subject/${school.id}/${teacher.id}`}
                    text={
                      teacherSubjects?.length
                        ? "Change Subjects"
                        : "Assign Subjects"
                    }
                    className={"py-1 mt-5"}
                  />
                </div>
              ) : (
                <div className="mt-5">
                  <InfoCard
                    status={"warning"}
                    message={"Assign a campus first to perform this action"}
                  />
                </div>
              )}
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
              {teacherSchoolProfile.campus_profiles.length ? (
                <div className={"py-1 mt-5"}>
                  <Button
                    to={`/schools/make-campus-school/${school.id}/${teacher.id}`}
                    text={`${
                      teacherAdminCampuses?.length > 0
                        ? "Change Admin privilege"
                        : "Add Admin privilege"
                    }`}
                  />
                </div>
              ) : (
                <div className="mt-5">
                  <InfoCard
                    status={"warning"}
                    message={"Assign a campus first to perform this action"}
                  />
                </div>
              )}
            </div>
            <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
              <div className="">
                <span className="font-semibold text-red-600">
                  {" "}
                  Remove Teacher From School
                </span>
              </div>
              <div className="mt-5">
                <InfoCard
                  status={"warning"}
                  message={
                    "Removing this Teacher will permanently remove his/her profile from your school and campuses. This action cannot be undone."
                  }
                />
              </div>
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
                  color="red"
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
