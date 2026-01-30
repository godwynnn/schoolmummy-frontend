import { XMarkIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { useNavigate, useOutletContext } from "react-router-dom";
import Button from "../../../components/Button";
import InfoCard from "../../../components/InfoCard";
import { useConfirmContext } from "../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";
import AssignStudentCampus from "../AssignStudentCampus";
import AssignStudentClass from "../AssignStudentClass";
import EditStudent from "../EditStudent";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function StudentProfile({ studentProfile }) {
  const { setIsLoading } = useLoadingContext();
  const { setConfirmStatus } = useConfirmContext();
  const { getSchool, school } = useOutletContext();
  const { setModalStatus } = useModalContext();
  const navigate = useNavigate();

  const removeStudentFromSchool = () => {
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/students",
      data: {
        student_id: studentProfile.user.id,
        school_id: studentProfile.school.id,
        campus_id: studentProfile.campus?.id,
      },
      method: "DELETE",
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          getSchool();
          toast.success("Student removed");
          navigate(`/sms/schools/${studentProfile.school.id}?tab=students`);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      },
      onError: (response) => {
        toastMessage("error", response.error);
      },
    });
  };

  return (
    <>
      <div className="w-full">
        <div className="flex flex-row gap-2">
          <div>
            {studentProfile.user.avatar ? (
              <img
                className="md:w-15 md:h-15 h-15 w-15 mx-auto rounded-full"
                src={ENDPOINT + studentProfile.user.avatar}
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
            <p className="text-gray-600 text-sm">
              {studentProfile.class_profile?.school_class?.name}{" "}
              {studentProfile.department?.name &&
                `- ${studentProfile.department?.name}`}
            </p>
          </div>
        </div>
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
            <p className="font-semibold">Date of birth:</p>{" "}
            <p>
              {" "}
              {new Date(studentProfile?.user?.date_of_birth).toLocaleDateString(
                undefined,
                {
                  year: "numeric",
                  month: "numeric",
                  day: "numeric",
                },
              )}
            </p>
          </div>
          {studentProfile.is_admin_created && (
            <div>
              <Button
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: (
                      <EditStudent
                        studentProfile={studentProfile}
                        school={school}
                        getSchool={getSchool}
                      />
                    ),
                    title: "Edit Student Profile",
                  }))
                }
                text={"Edit Student Profile"}
              />
            </div>
          )}
        </div>
        <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize bg-gray-50 mt-10">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold text-lg text-blue-600">
              School Profile
            </p>{" "}
          </div>
          <div className="flex-col flex gap-5">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap gap-5 text-sm">
                <p className="font-semibold">Campus:</p>{" "}
                <p>{studentProfile?.campus?.name}</p>
              </div>
              <div>
                <Button
                  onClick={() =>
                    setModalStatus(() => ({
                      isOpen: true,
                      content: (
                        <AssignStudentCampus
                          studentSchoolProfile={studentProfile}
                          school={school}
                          getSchool={getSchool}
                        />
                      ),
                      title: "Edit Student Profile",
                    }))
                  }
                  text={"Assign campus"}
                />
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap gap-5  text-sm">
                <p className="font-semibold">Class:</p>{" "}
                <p>{studentProfile?.class_profile.school_class?.name}</p>
              </div>
              <div>
                <Button
                  onClick={() =>
                    setModalStatus(() => ({
                      isOpen: true,
                      content: (
                        <AssignStudentClass
                          studentSchoolProfile={studentProfile}
                          school={school}
                          getSchool={getSchool}
                        />
                      ),
                      title: "Edit Student Profile",
                    }))
                  }
                  text={"Assign class"}
                />
              </div>
            </div>
          </div>
        </div>

        {studentProfile.is_admin_created && (
          <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize mt-5 bg-gray-50">
            <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
              <p className="font-semibold text-lg text-red-600">
                Security
              </p>{" "}
            </div>

            <div className="">
              <p className="flex flex-col gap-2">
                <span className="font-semibold"> Password</span>{" "}
                <span>{studentProfile?.password}</span>
              </p>
            </div>

            <div className="mt-5">
              <p className="flex flex-col gap-2">
                <span className="font-semibold"> SMID:</span>
                <span className="lowercase">
                  {" "}
                  {studentProfile?.user.public_id}
                </span>
              </p>
            </div>

            {studentProfile?.user.email?.startsWith(
              studentProfile?.user.username,
            ) && (
              <div className="mt-5">
                <p className="flex flex-col gap-2">
                  <span className="font-semibold"> Email:</span>
                  <span className="lowercase">
                    {" "}
                    {studentProfile?.user.email}
                  </span>
                </p>
              </div>
            )}
          </div>
        )}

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
            <InfoCard
              message={
                "Removing this Student will remove his/her profile from your school and campuses"
              }
              status={"warning"}
            />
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
                        <strong>{studentProfile.school.name}</strong>
                      </p>
                    ),
                    status: "danger",
                  }))
                }
                color="red"
                icon={<XMarkIcon width={18} />}
                textColor={"hover:text-white text-red-500"}
                text={"Remove Student"}
              ></Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default StudentProfile;
