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

function AssignClass() {
  const { user, setUser } = useUserContext();
  const { campuses } = UseCampusesContext();
  const { schools, setSchools } = useSchoolsContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const [teacher, setTeacher] = useState(false);
  const { teachers } = UseTeachersContext();
  const params = useParams();
  const teacherId = params.tid;
  const schoolId = params.sid;
  const [classesList, setClassesList] = useState("");
  const [campusesList, setCampusesList] = useState("");
  const { classes } = UseClassesContext();
  const [teacherClasses, setTeacherClasses] = useState([]);
  const [teacherCampuses, setTeacherCampuses] = useState([]);
  const [assignCampusForm, setAssignCampusForm] = useState({
    campus_id: "",
    class_ids: "",
    teacher_id: teacherId,
    school_id: '',
  });

console.log(campusesList)
    useEffect(() => {
      if (campuses) {
        let campusesList = [];
        campuses
          .filter((campus, _) => campus.school == teacher.school)
          .map((campus, _) =>
            campusesList.push({ value: campus.id, title: campus.name })
          );
        setCampusesList(() => ({ options: campusesList }));
      }
    }, [teacher,campuses]);
  
    
    // useEffect(() => {
    //   if (campuses && teacher) {
    //     setTeacherCampuses(
    //       (_) =>({options:campuses.filter((campus) => teacher?.campus_profiles.includes(campus.id)).map((campus)=>({value:campus.id,title:campus.name}))})
    //     );
    //   }
    // }, [teacher]);

  useEffect(() => {
    if (schools && teacher) {
      setSchool(() => schools.filter((school, _) => school.id == teacher.school)[0]);
    }
  }, [schools, teacher]);

  // console.log(teacherCampuses)

  useEffect(() => {
    if (school) {
      setAssignCampusForm((current) => ({ ...current, school_id: school.id }));
    }
  }, [school]);

  console.log(assignCampusForm)


  // useEffect(() => {
  //   setAssignCampusForm((current) => ({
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
    if (teachers) {
      setTeacher(
        () => teachers.filter((teacher, _) => teacher.id == teacherId)[0]
      );
    }
  }, [teachers]);


  useEffect(() => {
    if (teacher) {
      setAssignCampusForm((current) => ({ ...current, teacher_id: teacher.id }));
      if (teacher.classes.length > 0) {
        let classesList = [];
        for (let i = 0; i < teacher.classes.length; i++) {
          classesList.push({
            value: teacher.classes[i].class.id,
            title: `${teacher.classes[i].class.section.name} ${teacher.classes[i].class.index}`,
          });
        }
        setTeacherClasses((current) => ({ options: classesList }));
      }
    }
  }, [teacher]);

  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(assignCampusForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [assignCampusForm]);

  const submitAssignCampusForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();

    POST({
      url: "/admin/teacher/assign-class",
      body: assignCampusForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Campus assigned successfully");
          setSchools((current) => response.schools);
          navigate(`/admin/assign/subject/${teacher.id}`);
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
        <p className="text-lg">Assign Class</p>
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
              Assign Teacher to Class
            </p>

            <div className="mt-4 p-3 w-full">
              {teacher && classesList && campusesList ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitAssignCampusForm}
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
                          setAssignCampusForm((current) => ({
                            ...current,
                            campus_id: value,
                          }))
                        }
                      ></Select>
                    </div>
                    <div className="mt-4 ">
                      <Select
                        multiple={1}
                        label={"Classes (Select all that applies) *"}
                        name={"classes"}
                        // selected={campus.sections.split("|")}
                        id={"classes"}
                        title={"Select classes"}
                        options={classesList}
                        selected={teacherClasses}
                        onChange={(value) =>
                          setAssignCampusForm((current) => ({
                            ...current,
                            class_ids: value,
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

export default AssignClass;
