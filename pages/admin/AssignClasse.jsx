import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import { useNavigate, useParams } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useTeacherSchoolProfilesContext } from "../../contexts/admin/TeachersContext";
import { UseClassesContext } from "../../contexts/admin/ClassesContext";
import CircularLoading from "../../components/CircularLoading";
import { ENDPOINT } from "../../utils/env";
import { UseCampusesContext } from "../../contexts/admin/CampusesContext";

function AssignClass() {
  const { user, setUser } = useUserContext();
  const { campuses } = UseCampusesContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const [teacher, setTeacher] = useState(false);
  const { teachers } = useTeacherSchoolProfilesContext();
  const params = useParams();
  const teacherId = params.tid;
  const [classesList, setClassesList] = useState('');
  const { classes } = UseClassesContext();
  const [teacherClasses, setTeacherClasses] = useState([]);
  const [assignClassForm, setAssignClassForm] = useState({
    class_ids: '',
    teacher_id: '',
    school_id:''
  });

  useEffect(() => {
    if (schools) {
      setSchool(
        () => schools.filter((school, _) => school.id == teacher.school)[0]
      );
    }
  }, [teacher]);


  useEffect(() => {
    setAssignClassForm((current) => ({
      ...current,
      class_ids: classesList.value,
    }));
  }, [classesList.value]);

  useEffect(() => {
    if(school){
    setAssignClassForm((current) => ({
      ...current,
      school_id: school.id,
    }))
  }
  }, [school]);

  useEffect(() => {
    if(teacher){
    setAssignClassForm((current) => ({
      ...current,
      teacher_id: teacher.id,
    }))
  }
  }, [teacher]);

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
  }, [school, schools, campus]);

  useEffect(() => {
    if (teachers) {
      setTeacher(
        () => teachers.filter((teacher, _) => teacher.id == teacherId)[0]
      );
    }
  }, [teachers]);

  useEffect(() => {
    if (teacher) {
      setAssignClassForm((current) => ({ ...current, teacher_id: teacher.id }));
      if (teacher.classes.length > 0) {
        let classesList = [];
        for (let i = 0; i < teacher.classes.length; i++) {
          classesList.push({
            value: teacher.classes[i].id,
            title: `${teacher.classes[i].section.name} ${teacher.classes[i].index}`,
          });
        }
        setTeacherClasses((current) => ({ options: classesList }));
      }
    }
  }, [classesList]);

  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(assignClassForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [assignClassForm]);

  const submitAssignClassForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();

    POST({
      url: "/academy/teacher/assign-class",
      body: assignClassForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Class assigned successfully");
          setSchoolProfiles((current) => response.profiles);
          navigate(`/teacher/profile/${school.id}/${teacher.id}`);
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
        <p className="text-lg">Assign Classes</p>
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
              Assign Teacher to Classes
            </p>

            <div className="mt-4 p-3 w-full">
              {teacher && classesList && teacherClasses ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitAssignClassForm}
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

                    <div className="mt-4 ">
                      <CustomSelect
                        multiple={1}
                        label={"Classes (Select all that applies) *"}
                        name={"classes"}
                        // selected={campus.sections.split("|")}
                        id={"classes"}
                        title={"Select classes"}
                        options={classesList}
                        selected={teacherClasses}
                        onChange={(value)=>{
                          setAssignClassForm((current)=>({
                            ...current,class_ids:value
                          }))
                        }}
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

export default AssignClass;
