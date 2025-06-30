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
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function TeacherProfile({ teacher, teacherCampuses, school }) {
  const { isLoading, setIsLoading } = useLoadingContext();
  const { schools, setSchools } = useSchoolsContext();
  const [teacherClasses, setTeacherClasses] = useState([]);
  // const [teacherCampuses, setTeacherCampuses] = useState([]);
  const { confirmStatus, setConfirmStatus } = useConfirmContext();
  const navigate = useNavigate();


  const removeTeacherFromSchool = () => {
    setIsLoading(() => true);
    POST({
      url: "/admin/teacher/remove",
      body: { teacher_id: teacher.id, school_id: school.id },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Teacher removed successfully");
          setSchools((current) => response.schools);
          navigate(`/admin/sms/school/${school.id}`);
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
      <div className="w-full">
        {teacher.avatar ? (
          <img
            className="md:w-32 md:h-32 h-20 w-20 mx-auto rounded-full"
            src={ENDPOINT + teacher.avatar}
            alt={teacher.user.first_name}
          />
        ) : (
          <div className="md:w-24 md:h-24 h-20 w-20 rounded-full mx-auto bg-green-200 items-center justify-center flex">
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
        <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize bg-gray-50">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold text-lg text-blue-600">
              Personal Information
            </p>{" "}
          </div>
          <div className="flex flex-wrap gap-5">
            <p className="font-semibold">Gender:</p> <p>{teacher?.gender}</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <p className="font-semibold">Email address:</p>{" "}
            <p className=" normal-case">{teacher?.email}</p>
          </div>
          {/* <LinkButton to={`/admin/sms/teacher/profile/edit/${teacher.id}`} text={"Edit Teacher Profile"} /> */}
        </div>

        <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize mt-5 bg-gray-50">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold text-lg text-black">Academic Profile</p>{" "}
          </div>

          <div className="border-b border-neutral-200 bg-gray-200 p-3 rounded-lg">
            <div className="flex flex-wrap gap-5">
              <span className="font-semibold"> School:</span>
              <span>{teacher ? school?.name : "Not assigned"}</span>
            </div>
            {schools.length > 1 && (
              <LinkButton
                icon={<ArrowRightIcon width={18} />}
                to={`/admin/sms/assign/school/${teacher.id}`}
                text={`${
                  school ? "Transfer to another School" : "Assign School"
                }`}
                className={"py-1 mt-5"}
              />
            )}
          </div>
          <div className="border-b border-neutral-200 pb-5 bg-gray-200 p-5 rounded-lg">
            <div className="flex flex-wrap gap-5">
              <span className="font-semibold">
                {" "}
                {teacherCampuses.length > 1 ? "Campuses" : "Campus"} :
              </span>{" "}
              <span>
                {teacherCampuses?.length > 0
                  ? teacherCampuses.map((campus) => campus.name).join(", ")
                  : "Not assigned"}
              </span>
            </div>
            <LinkButton
              to={`/admin/sms/assign/campus/${school.id}/${teacher.id}`}
              text={`${
                teacherCampuses?.length > 0 ? "Change Campus" : "Assign Campus"
              }`}
              className={"py-1 mt-5"}
            />
          </div>
          {/* <div className="border-b border-neutral-200 pb-5 bg-gray-200 p-5 rounded-lg">
            <div className="flex flex-wrap gap-5">
              <span className="font-semibold"> Classes:</span>{" "}
              <span>
                {teacher.classes.length
                  ? teacherClasses.join(", ")
                  : "Not assigned"}
              </span>
            </div>
            {teacher?.campus_profiles.length > 0 ? (
              <LinkButton
                to={`/admin/sms/assign/class/${teacher.id}`}
                text={
                  teacher.classes.length ? "Change Classes" : "Assign Classes"
                }
                className={"py-1 mt-5"}
              />
            ) : (
              <span className="p-2 bg-amber-400 text-sm">
                To assign class, use the button above to assign campus first
              </span>
            )}
          </div> */}
        </div>
        <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 mt-5 bg-gray-50">

          <div className="border-b border-neutral-200 bg-gray-200 p-3 rounded-lg">
            <div className="flex flex-wrap gap-5">
              <span className="font-semibold text-red-600"> Remove Teacher From School</span>
            </div>
            <span className="p-1 bg-amber-300 px-2 text-sm">Removing this Teacher will remove his/her profile from your school and campuses</span>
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
