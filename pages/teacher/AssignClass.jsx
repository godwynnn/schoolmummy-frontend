import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { UseClassesContext } from "../../contexts/ClassesContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { ENDPOINT } from "../../utils/env";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";

function AssignClass() {
  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
  const [teacher, setTeacher] = useState(null);
  const params = useParams();
  const teacherId = params.tid;
  const campusId = params.cid;
  const [classesList, setClassesList] = useState(null);
  const { classes } = UseClassesContext();
  const [teacherClasses, setTeacherClasses] = useState(null);
  const [teacherCampuses, setTeacherCampuses] = useState(null);
  const [assignClassForm, setAssignClassForm] = useState({
    campus_id: campusId,
    class_ids: "",
    teacher_id: teacherId,
    school_id: "",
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
      setAssignClassForm((current) => ({ ...current, school_id: school.id }));
    }
  }, [school]);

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
      else{
        setTeacherClasses(() => []);
      }
    }
  }, [teacher]);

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
      url: "/academy/assign-class",
      body: assignClassForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Class assigned successfully");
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
                        onChange={(value) =>{
                          setAssignClassForm((current) => ({
                            ...current,
                            class_ids: value,
                          }))
                        }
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

export default AssignClass;
