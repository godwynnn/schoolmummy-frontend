import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { UseCampusesContext } from "../../contexts/business/school/CampusesContext";
import { useSchoolsContext } from "../../contexts/business/school/schoolsContext";
import { ENDPOINT } from "../../utils/env";
import { submitRequest } from "../../utils/submitRequest";

function AssignSubject() {
  const { campuses } = UseCampusesContext();
  const { schools, setSchools } = useSchoolsContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const [teacherSchoolProfile, setTeacherSchoolProfile] = useState(null);
  const params = useParams();
  const teacherId = params.tid;
  const schoolId = params.sid;
  const [classesList, setClassesList] = useState(null);
  const [campusesList, setCampusesList] = useState(null);
  const [teacherClasses, setTeacherClasses] = useState(null);
  const [teacherSubjects, setTeacherSubjects] = useState(null);
  const [teacherCampusProfiles, setTeacherCampusProfiles] = useState([]);
  const [assignSubjectForm, setAssignSubjectForm] = useState({
    class_profile_id: "",
    teacher_id: teacherId,
    school_id: schoolId,
    subject_ids: "",
  });

  console.log(teacherId);

  useEffect(() => {
    if (school && teacherSchoolProfile) {
      teacherSchoolProfile.teacher_campus_profiles.length &&
        setCampusesList(() =>
          teacherSchoolProfile.teacher_campus_profiles?.map((cp) => {
            let campus = school.campuses?.find((c) => c.id == cp.campus);
            return {
              value: campus.id,
              title: campus.name,
            };
          })
        );
    }
  }, [school, teacherSchoolProfile]);

  // useEffect(() => {
  //   submitRequest({
  //     url: "/academy/teacher-school-profile",
  //     method: "GET",
  //     params: { teacher_id: teacherId, school_id: schoolId },
  //     setIsLoading,
  //     onSuccess: (response) => {
  //       setTeacherSchoolProfile(() => response.profile);
  //     },
  //     onError: (err) => {
  //       toastMessage("error", err?.error || "Failed to get teacher profiles");
  //     },
  //   });
  // }, []);

  useEffect(() => {
    if (schools) {
      setSchool(() => schools.find((profile, _) => profile.id == schoolId));
    }
  }, [schools]);

  useEffect(() => {
    if (school) {
      setTeacherSchoolProfile(
        school.teacher_school_profiles.find((tsp) => tsp.user.id == teacherId)
      );

      setAssignSubjectForm((current) => ({ ...current, school_id: schoolId }));
    }
  }, [school]);

  console.log(teacherClasses);

  useEffect(() => {
    if (teacherSchoolProfile) {
      setTeacherClasses((current) =>
        teacherSchoolProfile.teacher_class_profiles?.map((cp) => ({
          value: cp.id,
          title: `${cp.school_class.name} ${cp.campus?.name || ""}`,
        }))
      );
    }
  }, [teacherSchoolProfile]);

  useEffect(() => {
    if (teacherSchoolProfile) {
      setTeacherClasses((current) =>
        school.teacher_campus_profiles
          ?.find((profile) => profile.campus == assignSubjectForm.campus_id)
          ?.teacher_class_profiles.map((clp) => ({
            value: clp.school_class.id,
            title: clp.school_class.name,
          }))
      );
    }
  }, [assignSubjectForm.campus_id]);

  console.log(teacherSubjects);
  useEffect(() => {
    if (teacherSchoolProfile) {
      setAssignSubjectForm((current) => ({ ...current, subject_ids: "" }));
      setTeacherSubjects((current) => []);

      if (teacherSchoolProfile.teacher_class_profiles.length > 0) {
        let subjectsList = teacherSchoolProfile.teacher_class_profiles
          .find(
            (teacherClassProfile, _) =>
              teacherClassProfile.id == assignSubjectForm.class_profile_id
          )
          ?.subjects.map((subject) => subject.id);
        setTeacherSubjects((current) => subjectsList);
      }
    }
  }, [assignSubjectForm.class_profile_id]);

  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(assignSubjectForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [assignSubjectForm]);

  const submitAssignSubjectForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();

    submitRequest({
      url: "/academy/assign-subject",
      data: assignSubjectForm,
      setIsLoading,
      onSuccess: (res) => {
        if (res["status"] == "success") {
          toast.success("Subjects assigned successfully");
          setSchools((current) => res.profiles);
          navigate(`/business/school/teacher/profile/${schoolId}/${teacherId}`);
        } else if (res["status"] == "error") {
          toast.error(res["error"]);
        }
      },
      onError: (res) => {
        toast.error(res.error);
      },
    });
  };

  return (
    <section className="md:p-5 p-2">
      {/* <div className="container border-b border-b-gray-200 pb-3 mb-10 w-full">
        <p className="text-lg">Assign Subjects</p>
      </div> */}
      <div className="mt-5">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 w-full rounded-2xl flex-col flex items-center flex-1"
            style={{
              maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              Assign Subject to Teacher
            </p>

            <div className="mt-4 p-3 w-full">
              {teacherSchoolProfile && school && teacherClasses ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitAssignSubjectForm}
                >
                  <div className="">
                    <div className="w-full">
                      {teacherSchoolProfile.user.avatar ? (
                        <img
                          className="md:w-24 md:h-24 h-20 w-20 mx-auto rounded-full"
                          src={ENDPOINT + teacherSchoolProfile.user.avatar}
                          alt={teacherSchoolProfile.user.first_name}
                        />
                      ) : (
                        <div className="md:w-20 md:h-20 h-16 w-16 rounded-full mx-auto bg-green-200 items-center justify-center flex">
                          <span className="text-4xl">
                            {teacherSchoolProfile?.user?.first_name[0]}
                          </span>
                        </div>
                      )}

                      <h2 className="text-center sm:text-2xl font-semibold mt-3">
                        {" "}
                        {teacherSchoolProfile.user.first_name}{" "}
                        {teacherSchoolProfile.user.last_name}
                      </h2>
                    </div>
                    {campusesList && (
                      <div className=" mt-4 ">
                        <CustomSelect
                          label={"Select Campus"}
                          name={"campus"}
                          id={"campus"}
                          title={"Select Campus"}
                          options={campusesList}
                          value={assignSubjectForm.campus_id}
                          onChange={(value) =>
                            setAssignSubjectForm((current) => ({
                              ...current,
                              campus_id: value,
                            }))
                          }
                        ></CustomSelect>
                      </div>
                    )}
                    <div className="mt-4 ">
                      <CustomSelect
                        label={"Class"}
                        name={"class"}
                        // selected={campus.sections.split("|")}
                        id={"class"}
                        title={"Select Class"}
                        value={assignSubjectForm.class_profile_id}
                        options={teacherClasses}
                        // selected={teacherClasses}
                        onChange={(value) =>
                          setAssignSubjectForm((current) => ({
                            ...current,
                            class_profile_id: value,
                          }))
                        }
                      ></CustomSelect>
                    </div>
                    <div className="mt-4 ">
                      <CustomSelect
                        multiple={1}
                        label={"Subjects (Select all that applies) *"}
                        name={"subjects"}
                        // selected={campus.sections.split("|")}
                        id={"subjects"}
                        title={"Select subjects"}
                        options={school.subjects?.map((subject) => ({
                          title: subject.name,
                          value: subject.id,
                        }))}
                        selected={teacherSubjects}
                        value={assignSubjectForm.subject_ids}
                        onChange={(value) =>
                          setAssignSubjectForm((current) => ({
                            ...current,
                            subject_ids: value,
                          }))
                        }
                      ></CustomSelect>
                    </div>
                  </div>

                  <p className=" mt-10 text-center">
                    <Button
                      disabled={submitBtnDisabled}
                      className=""
                      name="register"
                      value="Register"
                      text={"Submit"}
                    />
                  </p>
                </form>
              ) : (
                <CircularLoading />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AssignSubject;
