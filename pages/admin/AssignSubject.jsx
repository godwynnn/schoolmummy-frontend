import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Button from "../../components/Button";
import Select from "../../components/Select";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useNavigate, useParams } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { UseTeachersContext } from "../../contexts/admin/TeachersContext";
import { UseClassesContext } from "../../contexts/admin/ClassesContext";
import CircularLoading from "../../components/CircularLoading";
import { ENDPOINT } from "../../utils/env";
import { UseCampusesContext } from "../../contexts/admin/CampusesContext";
import { useSubjectsContext } from "../../contexts/admin/SubjectsContext";

function AssignSubject() {
  const { user, setUser } = useUserContext();
  const { campuses } = UseCampusesContext();
  const { schools, setSchools } = useSchoolsContext();
  const { subjects, setSubjects } = useSubjectsContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const [teacher, setTeacher] = useState(false);
  const { teachers } = UseTeachersContext();
  const params = useParams();
  const teacherId = params.tid;
  const [classesList, setClassesList] = useState("");
  const [subjectsList, setSubjectsList] = useState("");
  const [campusesList, setCampusesList] = useState("");
  const { classes } = UseClassesContext();
  const [teacherClasses, setTeacherClasses] = useState([]);
  const [teacherSubjects, setTeacherSubjects] = useState([]);
  const [teacherCampuses, setTeacherCampuses] = useState([]);
  const [assignSubjectForm, setAssignSubjectForm] = useState({
    campus_id: "",
    class_id: "",
    teacher_id: teacherId,
    school_id: "",
    subject_ids: "",
  });

  useEffect(() => {
    if (teacher && campuses) {
      let campusesList = teacher?.campus_profiles.map((campus, _) => ({
        value: campus.campus.id,
        title: campus.campus.name,
      }));
      setCampusesList(() => ({ options: campusesList }));
    }
  }, [teacher, campuses]);

  // useEffect(() => {
  //   if (campuses && teacher) {
  //     setTeacherCampuses(
  //       (_) =>({options:campuses.filter((campus) => teacher?.campus_profiles.includes(campus.id)).map((campus)=>({value:campus.id,title:campus.name}))})
  //     );
  //   }
  // }, [teacher]);

  useEffect(() => {
    if (schools && teacher) {
      setSchool(
        () => schools.filter((school, _) => school.id == teacher.school)[0]
      );
    }
  }, [schools, teacher]);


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
    if (teacher) {
      let classesList = [];
      for (let i = 0; i < teacher.classes.length; i++) {
        classesList.push({
          value: teacher.classes[i].class.id,
          title: `${teacher.classes[i].class.section.name} ${teacher.classes[i].class.index}`,
        });
      }
      setClassesList((current) => ({ options: classesList }));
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
    if (teachers) {
      setTeacher(
        () => teachers.filter((teacher, _) => teacher.id == teacherId)[0]
      );
    }
  }, [teachers]);

  useEffect(() => {
    if (teacher) {
      setAssignSubjectForm((current) => ({
        ...current,
        teacher_id: teacher.id,
      }));
      if (teacher.classes.length > 0) {
        let classesList = [];
        for (let i = 0; i < teacher.classes.length; i++) {
          classesList.push({
            value: teacher.classes[i].id,
            title: `${teacher.classes[i].name}`,
          });
        }
        setTeacherClasses((current) => ({ options: classesList }));
      }
    }
  }, [teacher]);

  useEffect(() => {
    if (teacher) {
      setAssignSubjectForm((current) => ({ ...current, subject_ids: "" }))
      setTeacherSubjects((current) => ([]));

      if (teacher.classes.length > 0) {
        let subjectsList = teacher.classes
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
      url: "/admin/teacher/assign-subject",
      body: assignSubjectForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Subjects assigned successfully");
          setSchools((current) => response.schools);
          navigate(`/admin/teacher/profile/${school.id}/${teacher.id}`);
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
    <section className="">
      <div className="container border-b border-b-gray-200 pb-3 mb-10 w-full">
        <p className="text-lg">Assign Subjects</p>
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
              {teacher && classesList && campusesList ? (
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
                          alt={teacher.user.first_name}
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
                        {teacher.user.first_name} {teacher.user.last_name}
                      </h2>
                    </div>

                    <div className="col-xl-12 mt-4 ">
                      <Select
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
                      ></Select>
                    </div>
                    <div className="mt-4 ">
                      <Select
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
                      ></Select>
                    </div>
                    <div className="mt-4 ">
                      <Select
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
                      ></Select>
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
