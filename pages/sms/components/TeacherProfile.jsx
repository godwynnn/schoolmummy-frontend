import { XMarkIcon } from "@heroicons/react/20/solid";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import InfoCard from "../../../components/InfoCard";
import InlineItem from "../../../components/InlineItem";
import { useConfirmContext } from "../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";
import AssignCampus from "../AssignCampus";
import AssignClass from "../AssignClass";
import AssignSubject from "../AssignSubject";
import MakeCampusAdmin from "../MakeCampusAdmin";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function TeacherProfile({
  teacherSchoolProfile,
  school,
  getTeacherSchoolProfile,
  getSchool,
}) {
  const [teacherAdminCampuses, setTeacherAdminCampuses] = useState("");

  const { setIsLoading } = useLoadingContext();
  const [teacherSubjects, setTeacherSubjects] = useState(null);
  const [teacherCampusProfiles, setSchoolCampusProfiles] = useState(null);
  const { setSnackBarContext } = useSnackBarContext();
  const { setConfirmStatus } = useConfirmContext();
  const { setModalStatus } = useModalContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (teacherSchoolProfile) {
      setSchoolCampusProfiles(
        (current) => teacherSchoolProfile.teacher_campus_profiles
      );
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
    if (teacherCampusProfiles) {
      setTeacherAdminCampuses((_) =>
        teacherCampusProfiles.filter((campus) => campus.is_admin)
      );
    }
  }, [teacherCampusProfiles]);

  const removeTeacherFromSchool = () => {
    setIsLoading(() => true);
    submitRequest({
      url: "/academy/remove-teacher",
      data: { teacher_id: teacherSchoolProfile.user.id, school_id: school.id },
      method: "DELETE",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Teacher removed",
          }));
          getSchool();
          navigate(`/sms/schools/${school.id}`);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      },
      onError: (error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      },
    });
  };
  return (
    <>
      {teacherSchoolProfile && school ? (
        <div className="w-full text-xs">
          <div>
            {teacherSchoolProfile.user.avatar ? (
              <img
                className="md:w-20 md:h-20 h-16 w-16 mx-auto rounded-full"
                src={ENDPOINT + teacherSchoolProfile.user.avatar}
                alt={teacherSchoolProfile.user.first_name}
              />
            ) : (
              <div className="md:w-16 md:h-16 h-16 w-16 rounded-full mx-auto bg-green-200 items-center justify-center flex">
                <span className="text-4xl">
                  {teacherSchoolProfile.user?.first_name[0]}
                </span>
              </div>
            )}

            <p className="text-center text-lg md:text-2xl font-semibold mt-3">
              {" "}
              {teacherSchoolProfile.user.first_name}{" "}
              {teacherSchoolProfile.user.last_name}
            </p>
            {teacherSchoolProfile.professional_profile.username && (
              <div className="text-center mt-5">
                <Button
                  text={"Professional Profile"}
                  to={`/p/${teacherSchoolProfile.professional_profile.username}`}
                />
              </div>
            )}
          </div>
          <div className=" flex flex-col gap-3 mt-5">
            <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
              <p className="font-semibold md:text-lg">Personal Information</p>
            </div>
            <div className="p-2">
              <div className="flex flex-wrap gap-5">
                <p className="font-semibold">Gender:</p>{" "}
                <p>{teacherSchoolProfile.user.gender}</p>
              </div>
              {/* <div className="flex flex-wrap gap-5">
                <p className="font-semibold">Email address:</p>{" "}
                <p className=" normal-case">{teacherSchoolProfile.email}</p>
              </div> */}
              {/* <Button to={`/teacher/profile/edit/${teacherSchoolProfile.teacher}`} text={"Edit Teacher Profile"} /> */}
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
                  to={`/assign/sms/schools/${teacherSchoolProfile.user.id}`}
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
                  {teacherCampusProfiles?.length > 1 ? "Campuses" : "Campus"} :
                </span>{" "}
                <span>
                  {teacherCampusProfiles?.length > 0
                    ? teacherCampusProfiles
                        .map((campus) => campus.campus.name)
                        .join(", ")
                    : "Not assigned"}
                </span>
              </div>
              <div className={"py-1 mt-5"}>
                <Button
                  onClick={() =>
                    setModalStatus(() => ({
                      isOpen: true,
                      content: (
                        <AssignCampus
                          getTeacherSchoolProfile={getTeacherSchoolProfile}
                          teacherSchoolProfile={teacherSchoolProfile}
                          school={school}
                          getSchool={getSchool}
                        />
                      ),
                      title: "Assign Campus",
                    }))
                  }
                  text={`${
                    teacherCampusProfiles?.length > 0
                      ? "Change campus"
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
                  {teacherSchoolProfile.teacher_class_profiles?.length
                    ? [
                        ...new Set(
                          teacherSchoolProfile.teacher_class_profiles.map(
                            (class_profile) => class_profile?.school_class?.name
                          )
                        ),
                      ].join(", ")
                    : "Not assigned"}
                </p>
              </div>

              <div className={"py-1 mt-5"}>
                <Button
                  onClick={() =>
                    setModalStatus(() => ({
                      isOpen: true,
                      content: (
                        <AssignClass
                          teacherSchoolProfile={teacherSchoolProfile}
                          school={school}
                          getSchool={getSchool}
                        />
                      ),
                      title: "Assign Class",
                    }))
                  }
                  text={
                    teacherCampusProfiles?.length
                      ? "Change Classes"
                      : "Assign Classes"
                  }
                  className={"py-1 mt-5"}
                />
              </div>
            </div>
            <div className="bg-gray-100 p-3 rounded-lg">
              <div className="flex flex-wrap gap-5">
                <span className="font-semibold"> Subjects:</span>{" "}
                <span>
                  {teacherSubjects?.length
                    ? [...new Set(teacherSubjects)].join(", ")
                    : "Not assigned"}
                </span>
              </div>
              {teacherSchoolProfile.teacher_class_profiles?.length ? (
                <div className={"py-1 mt-5"}>
                  <Button
                    onClick={() =>
                      setModalStatus(() => ({
                        isOpen: true,
                        content: (
                          <AssignSubject
                            teacherSchoolProfile={teacherSchoolProfile}
                            school={school}
                            getSchool={getSchool}
                          />
                        ),
                        title: "Assign Subject",
                      }))
                    }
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
                    message={"Assign a class first to perform this action"}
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
                    {teacherAdminCampuses.map((acp, _) => (
                      <InlineItem item={acp.campus.name} key={acp.id} />
                    ))}
                  </div>
                </>
              ) : (
                <p>This Teacher does not have any Administrator privilege</p>
              )}
              {teacherCampusProfiles?.length ? (
                <div className={"py-1 mt-5"}>
                  <Button
                    onClick={() =>
                      setModalStatus(() => ({
                        isOpen: true,
                        content: (
                          <MakeCampusAdmin
                            getTeacherSchoolProfile={getTeacherSchoolProfile}
                            teacherSchoolProfile={teacherSchoolProfile}
                            teacherAdminCampuses={teacherAdminCampuses}
                            school={school}
                          />
                        ),
                        title: "Assign Campus",
                      }))
                    }
                    text={`${
                      teacherAdminCampuses?.length > 0
                        ? "Change privilege"
                        : "Add privilege"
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
            {teacherSchoolProfile.user.id != school.user.id && (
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
                        title:
                          "Are you sure you want to remove this teacherSchoolProfile",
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
            )}
          </div>
        </div>
      ) : (
        <CircularLoading />
      )}
    </>
  );
}

export default TeacherProfile;
