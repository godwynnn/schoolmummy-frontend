import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { UseCampusesContext } from "../../contexts/school/CampusesContext";
import { UseClassesContext } from "../../contexts/school/ClassesContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { useTeacherSchoolProfilesContext } from "../../contexts/school/TeacherSchoolProfilesContext";
import { useSubjectsContext } from "../../contexts/SubjectsContext";
import { useUserContext } from "../../contexts/UserContext";
import { ENDPOINT } from "../../utils/env";
import { POST } from "../../utils/request";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";

function AssignSubject() {
  const { user, setUser } = useUserContext();
  const { campuses } = UseCampusesContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const { subjects, getSubjects } = useSubjectsContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const [teacherSchoolProfile, setTeacherSchoolProfile] = useState(null);
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const params = useParams();
  const teacherId = params.tid;
  const schoolId = params.sid;
  const [classesList, setClassesList] = useState([]);
  const [subjectsList, setSubjectsList] = useState([]);
  const [campusesList, setCampusesList] = useState([]);
  const { classes } = UseClassesContext();
  const [teacherClasses, setTeacherClasses] = useState([]);
  const [teacherSubjects, setTeacherSubjects] = useState([]);
  const [teacherCampuses, setTeacherCampuses] = useState([]);
  const [assignSubjectForm, setAssignSubjectForm] = useState({
    campus_id: "",
    class_id: "",
    teacher_id: teacherId,
    school_id: schoolId,
    subject_ids: "",
  });


  useEffect(() => {
   getSubjects()
  },[]);

  useEffect(() => {
    if (teacherSchoolProfile) {
      setCampusesList(() => ({
        options: teacherSchoolProfile.campus_profiles.map((campus) => ({
          value: campus.campus.id,
          title: campus.campus.name,
        })),
      }));
    }
  }, [teacherSchoolProfile, campuses]);

    useEffect(() => {
      submitRequest({
        url: "/academy/teacher-school-profile",
        method: "GET",
        params: { teacher_id: teacherId,school_id:schoolId },
        setIsLoading,
        onSuccess: (response) => {
          setTeacherSchoolProfile(() => response.profile);
        },
        onError: (err) => {
          toastMessage("error", err?.error || "Failed to get teacher profiles");
        },
      });
    }, []);

  useEffect(() => {
    if (schoolProfiles && teacherSchoolProfile) {
      setSchool(
        () =>
          schoolProfiles.find(
            (profile, _) => profile.school.id == schoolId
          )?.school
      );
    }
  }, [schoolProfiles, teacherSchoolProfile]);

  useEffect(() => {
    if (school) {
      setAssignSubjectForm((current) => ({ ...current, school_id: school.id }));
    }
  }, [school]);

  // useEffect(() => {
  //   setAssignSubjectForm((current) => ({
  //     ...current,
  //     class_ids: classesList.value,
  //   }));
  // }, [classesList.value]);

  useEffect(() => {
    if (teacherSchoolProfile) {
      let classesList = [];
      for (let i = 0; i < teacherSchoolProfile.class_profiles.length; i++) {
        classesList.push({
          value: teacherSchoolProfile.class_profiles[i].class.id,
          title: `${teacherSchoolProfile.class_profiles[i].class.section.name} ${teacherSchoolProfile.class_profiles[i].class.index}`,
        });
      }
      setClassesList((current) => ({ options: classesList }));
    }
  }, [teacherSchoolProfile]);

  useEffect(() => {
    if (subjects.length > 0) {
      let subjectsList = [];
      for (let i = 0; i < subjects.length; i++) {
        subjectsList.push({
          value: subjects[i].id,
          title: `${subjects[i].name}`,
        });
      }
      setSubjectsList((current) => ({ options: subjectsList }));
    }
  }, [teacherSchoolProfile]);


  useEffect(() => {
    if (teacherSchoolProfile) {
      setAssignSubjectForm((current) => ({
        ...current,
        teacher_id: teacherSchoolProfile.id,
      }));
      if (teacherSchoolProfile.class_profiles.length > 0) {
        let classesList = [];
        for (let i = 0; i < teacherSchoolProfile.class_profiles.length; i++) {
          classesList.push({
            value: teacherSchoolProfile.class_profiles[i].id,
            title: `${teacherSchoolProfile.class_profiles[i].name}`,
          });
        }
        setTeacherClasses((current) => ({ options: classesList }));
      }
    }
  }, [teacherSchoolProfile]);

  useEffect(() => {
    if (teacherSchoolProfile) {
      setAssignSubjectForm((current) => ({ ...current, subject_ids: "" }));
      setTeacherSubjects((current) => []);

      if (teacherSchoolProfile.class_profiles.length > 0) {
        let subjectsList = teacherSchoolProfile.class_profiles
          .filter(
            (classProfile, _) =>
              classProfile.class.id == assignSubjectForm.class_id
          )[0]
          ?.subjects.map((subject) => ({
            value: subject.id,
            title: subject.name,
          }));
        setTeacherSubjects((current) => ({ options: subjectsList }));
      }
    }
  }, [assignSubjectForm.class_id]);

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

    POST({
      url: "/academy/teacher/assign-subject",
      body: assignSubjectForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Subjects assigned successfully");
          setSchoolProfiles((current) => response.profiles);
          navigate(
            `/schools/teacher/profile/${school.id}/${teacherSchoolProfile.id}`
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
              {teacherSchoolProfile && classesList && campusesList  && subjects ? (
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

                    <div className="col-xl-12 mt-4 ">
                      <CustomSelect
                        label={"Select Campus"}
                        name={"campus"}
                        id={"campus"}
                        title={"Select Campus"}
                        options={campusesList}
                        selected={teacherCampuses}
                        onChange={(value) =>
                          setAssignSubjectForm((current) => ({
                            ...current,
                            campus_id: value,
                          }))
                        }
                      ></CustomSelect>
                    </div>
                    <div className="mt-4 ">
                      <CustomSelect
                        label={"Class"}
                        name={"class"}
                        // selected={campus.sections.split("|")}
                        id={"class"}
                        title={"Select Class"}
                        options={classesList}
                        selected={teacherClasses}
                        onChange={(value) =>
                          setAssignSubjectForm((current) => ({
                            ...current,
                            class_id: value,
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
                        options={subjectsList}
                        selected={teacherSubjects}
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
