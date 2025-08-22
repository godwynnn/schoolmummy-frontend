import React from "react";
import LinkButton from "../LinkButton";
import Button from "../Button";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useNavigate } from "react-router-dom";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function StudentProfile({ studentProfile, school, teacher_is_admin }) {
  const { setTeacherProfiles } = useTeacherProfilesContext();

  const { setIsLoading } = useLoadingContext();
  const { setConfirmStatus } = useConfirmContext();
  const navigate = useNavigate();

  const removeStudentFromSchool = () => {
    setIsLoading(() => true);
    POST({
      url: "/teacher/remove-student",
      body: { student_id: studentProfile.id, school_id: school.id },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Student removed successfully");
          setTeacherProfiles(()=>response.profiles)
          navigate(
            `/sms/teacher/campus/${school.id}/${studentProfile.campus.id}`
          );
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
        <div className="flex flex-row gap-2">
          <div>
            {studentProfile.student.passport_photograph ? (
              <img
                className="md:w-15 md:h-15 h-15 w-15 mx-auto rounded-full"
                src={ENDPOINT + studentProfile.student.passport_photograph}
                alt={studentProfile.user.first_name[0]}
              />
            ) : (
              <div className="md:w-15 md:h-15 h-15 w-15 rounded-full mx-auto bg-blue-50 items-center justify-center flex relative">
                <span className="text-3xl">
                  {studentProfile?.user.first_name
                    ? studentProfile?.user.first_name[0]
                    : "S"}
                </span>
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <h2 className="sm:text-xl font-semibold">
              {" "}
              {studentProfile?.user?.first_name}{" "}
              {studentProfile?.user?.last_name}
            </h2>
            <p className="text-gray-600">
              {studentProfile.current_class?.section.name}{" "}
              {studentProfile.current_class?.index}
            </p>
          </div>
        </div>
        {teacher_is_admin && (
          <>
            <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize bg-gray-50 mt-10">
              <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
                <p className="font-semibold text-lg text-blue-600">
                  Personal Information
                </p>{" "}
              </div>
              <div className="flex flex-wrap gap-5">
                <p className="font-semibold">Gender:</p>{" "}
                <p>{studentProfile?.user?.gender}</p>
              </div>
              <div className="flex flex-wrap gap-5">
                <p className="font-semibold">Mode:</p>{" "}
                <p>{studentProfile.student?.mode}</p>
              </div>
              <div>
                <LinkButton
                  to={`/sms/teacher/student/profile/edit/${school.id}/${studentProfile.id}`}
                  text={"Edit Student Profile"}
                />
              </div>
            </div>
            <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize mt-5 bg-gray-50">
              <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
                <p className="font-semibold text-lg text-red-600">Security</p>{" "}
              </div>

              <div className="">
                <p className="flex flex-col gap-2">
                  <span className="font-semibold"> Password</span>{" "}
                  <span>{studentProfile?.student?.password}</span>
                  {/* <LinkButton
                to={`/profile/password/change`}
                text={"Change Password"}
                className={"py-1"}
              /> */}
                </p>
              </div>

              <div className="mt-5">
                <p className="flex flex-col gap-2">
                  <span className="font-semibold"> SIDN:</span>
                  <span className="lowercase">
                    {" "}
                    {studentProfile.student?.sidn}
                  </span>
                </p>
              </div>

              {/* {student?.user.email?.startsWith(student?.user.username) && (
            <div className="mt-5">
              <p className="flex flex-col gap-2">
                <span className="font-semibold"> Email:</span>
                <span className="lowercase"> {student?.user.email}</span>
                <LinkButton
                to={`/profile/email/change`}
                text={"Change Email"}
                className={"py-1"}
              /> 
              </p>
            </div>
          )} */}
            </div>

            <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize mt-5 bg-gray-50">
              <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
                <p className="font-semibold text-lg text-gray-600">Account</p>{" "}
              </div>

              <div className="border-b border-neutral-200 bg-gray-100 p-3 rounded-lg">
                <div className="flex flex-wrap gap-5">
                  <span className="font-semibold text-red-600">
                    {" "}
                    Remove This Student From Your School
                  </span>
                </div>
                <p className="p-1 bg-amber-300 px-2 text-sm mt-2">
                  Removing this Student will remove his/her profile from your
                  school and campuses
                </p>
                <div className="flex flex-wrap mt-5">
                  <Button
                    onClick={() =>
                      setConfirmStatus(() => ({
                        onAccept: removeStudentFromSchool,
                        isOpen: true,
                        title: "Are you sure you want to remove this student?",
                        message: (
                          <p>
                            This student will be removed from{" "}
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
                    text={"Remove Student"}
                  ></Button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default StudentProfile;
