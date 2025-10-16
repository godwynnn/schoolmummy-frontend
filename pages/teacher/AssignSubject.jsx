import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { UseClassesContext } from "../../contexts/ClassesContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSubjectsContext } from "../../contexts/SubjectsContext";
import { useUserContext } from "../../contexts/UserContext";
import { ENDPOINT } from "../../utils/env";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";

function AssignSubject() {
  const { user, setUser } = useUserContext();
  const { subjects, setSubjects } = useSubjectsContext();
  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
  const [teacher, setTeacher] = useState(null);
  const params = useParams();
  const teacherId = params.tid;
  const campusId = params.cid;

  const [classesList, setClassesList] = useState("");
  const [subjectsList, setSubjectsList] = useState("");
  const { classes } = UseClassesContext();
  const [teacherClasses, setTeacherClasses] = useState(null);
  const [teacherSubjects, setTeacherSubjects] = useState(null);
  const [assignSubjectForm, setAssignSubjectForm] = useState({
    campus_id: campusId,
    class_id: "",
    teacher_id: teacherId,
    school_id: "",
    subject_ids: "",
  });

  useEffect(() => {
    GET({
      url: "/academy/teacher-profile",
      params: { campus_id: campusId, teacher_id: teacherId },
    })
      .then((response) => {
        if (response.status == "success") {
          setTeacher(() => response.profile);
        } else if (response.error) {
          toastMessage("error", response.error);
          alert('New')
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);

  useEffect(() => {
    if (teacher) {
      setSchool(() => teacher.school);
    }
  }, [teacher]);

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
    if (classes.length > 0) {
      let classesList = [];
      for (let i = 0; i < classes.length; i++) {
        classesList.push({
          value: classes[i].id,
          title: `${classes[i].section.name} ${classes[i].index}`,
        });
      }
      setClassesList((current) => ({ options: classesList }));
    }
  }, [teacher]);

  useEffect(() => {
    if (teacher) {
      if (teacher.teacher_class_profiles.length > 0) {
        let classesList = [];
        for (let i = 0; i < teacher.teacher_class_profiles.length; i++) {
          classesList.push({
            value: teacher.teacher_class_profiles[i].class.id,
            title: `${teacher.teacher_class_profiles[i].class.section.name} ${teacher.teacher_class_profiles[i].class.index}`,
          });
        }
        setTeacherClasses((current) => ({ options: classesList }));
      }
    }
    else {
      setTeacherClasses(() => []);
    }
  }, [teacher]);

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
  }, [teacher]);


  useEffect(() => {
    if (teacher) {
      setAssignSubjectForm((current) => ({ ...current, subject_ids: "" }));
      setTeacherSubjects((current) => []);

      if (teacher.teacher_class_profiles.length > 0) {
        let subjectsList = teacher.teacher_class_profiles
          .filter(
            (teacherClassProfile, _) =>
              teacherClassProfile.class.id == assignSubjectForm.class_id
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
  const { setIsLoading } = useLoadingContext();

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
      url: "/academy/assign-subject",
      body: assignSubjectForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Subjects assigned successfully");
          navigate(`/view/teacher/${campusId}/${teacherId}`);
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
    <section className="md:p-5 p-3">
      <div className="">
        <p className="text-2xl font-semibold">Assign Subjects</p>
      </div>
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
              {teacher && classesList && teacherClasses ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitAssignSubjectForm}
                >
                  <div className="">
                    <div className="w-full">
                      {teacher.avatar ? (
                        <img
                          className="md:w-24 md:h-24 h-20 w-20 mx-auto rounded-full"
                          src={ENDPOINT + teacher.avatar}
                          alt={teacher.user?.first_name}
                        />
                      ) : (
                        <div className="md:w-20 md:h-20 h-16 w-16 rounded-full mx-auto bg-green-200 items-center justify-center flex">
                          <span className="text-4xl">
                            {teacher?.user?.first_name[0]}
                          </span>
                        </div>
                      )}

                      <h2 className="text-center sm:text-2xl font-semibold mt-3">
                        {" "}
                        {teacher.user?.first_name} {teacher.user?.last_name}
                      </h2>
                    </div>

                    <div className="mt-4 ">
                      <CustomSelect
                        label={"Class"}
                        name={"class"}
                        // selected={campus.sections.split("|")}
                        id={"class"}
                        title={"Select Class"}
                        options={teacherClasses}
                        // selected={teacherClasses}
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
