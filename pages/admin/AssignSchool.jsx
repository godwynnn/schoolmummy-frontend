import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import { useNavigate, useParams } from "react-router-dom";
import { useGeolocated } from "react-geolocated";
import { useModalContext } from "../../contexts/ModalContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { CircularProgress } from "@mui/material";
import { UseClassesContext } from "../../contexts/admin/ClassesContext";
import CircularLoading from "../../components/CircularLoading";
import { ENDPOINT } from "../../utils/env";
import { useTeacherSchoolProfilesContext } from "../../contexts/admin/TeacherSchoolProfilesContext";

function AssignSchool() {
  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();

  const { user, setUser } = useUserContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState('');
  const [campus, setCampus] = useState(false);
  const [teacher, setTeacher] = useState(false);
  const { teachers } = useTeacherSchoolProfilesContext();
  const params = useParams();
  const teacherId = params.tid;
  const [classesList, setClassesList] = useState({ value: "" });
  const [schoolList, setSchoolList] = useState({ value: "" });
  const [campusesList, setCampusesList] = useState({ value: "" });
  const { classes } = UseClassesContext();
  const [teacherClasses, setTeacherClasses] = useState([]);
  const [assignSchoolForm, setAssignSchoolForm] = useState({
    school_id: "",
    campus_ids: "",
    // classes: classesList.value || "",
    teacher_id: "",
  });

  useEffect(() => {
    if (schools) {
      let schoolList = [];
      schools.map((school, _) =>
        schoolList.push({ value: school.id, title: school.name })
      );
      setSchoolList(() => ({ options: schoolList }));
    }
  }, [schools]);

  useEffect(() => {
    if (assignSchoolForm.school_id) {
      setCampusesList(() => ({ options: [] }));
      let campusesList = [];
      schools
        .filter((school, _) => school.id == assignSchoolForm.school_id)[0]
        .campuses.map((campus, _) =>
          campusesList.push({ value: campus.id, title: campus.name })
        );
      setCampusesList(() => ({ options: campusesList }));
    }

    setAssignSchoolForm((current) => ({
      ...current,
      campus_ids: "",
    }));
  }, [assignSchoolForm.school_id]);

  // useEffect(() => {
  //   setAssignSchoolForm((current) => ({
  //     ...current,
  //     classes: classesList.value,
  //   }));
  // }, [classesList.value]);

  // useEffect(() => {
  //   if (classes.length > 0) {
  //     let classesList = [];
  //     for (let i = 0; i < classes.length; i++) {
  //       classesList.push({
  //         value: classes[i].id,
  //         title: `${classes[i].section.name} ${classes[i].index}`,
  //       });
  //     }
  //     setClassesList((current) => ({ options: classesList }));
  //   }
  // }, [school, schools, campus]);

  useEffect(() => {
    if (teachers) {
      setTeacher(
        () => teachers.filter((teacher, _) => teacher.id == teacherId)[0]
      );
    }
  }, [teachers]);

  useEffect(() => {
    if (schools && teacher) {
      setSchool(
        () => schools.filter((school, _) => school.id == teacher.school)[0]
      );
    }
  }, [schools]);

  useEffect(() => {
    if (teacher) {
      setAssignSchoolForm((current) => ({
        ...current,
        teacher_id: teacher.teacher,
      }));
    }
  }, [teacher]);

  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(assignSchoolForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [assignSchoolForm]);

  const submitAssignSchoolForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();

    POST({
      url: "/academy/teacher/assign-school",
      body: assignSchoolForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "School assigned successfully");
          setSchoolProfiles((current) => response.profiles);
          navigate(`/assign/campus/${school.id}/${teacher.id}`,{replace:true});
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
        <p className="text-lg">Assign School</p>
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
              Assign Teacher to School
            </p>

            <div className="mt-4 p-3 w-full">
              {teacher && classesList && schoolList && campusesList ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitAssignSchoolForm}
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
                      <CustomSelect
                        label={"Select School"}
                        name={"school"}
                        id={"school"}
                        title={"Select School"}
                        options={schoolList}
                        onChange={(value) =>
                          setAssignSchoolForm((current) => ({
                            ...current,
                            school_id: value,
                          }))
                        }
                      ></CustomSelect>
                    </div>

                    <div className="col-xl-12 mt-4 ">
                      <CustomSelect
                        label={"Select Campus(es)"}
                        multiple={campusesList?.options?.length > 1}
                        name={"campus"}
                        id={"campus"}
                        title={"Select Campus"}
                        options={campusesList}
                        onChange={(value) =>
                          setAssignSchoolForm((current) => ({
                            ...current,
                            campus_ids: value ? [...value] : "",
                          }))
                        }
                      ></CustomSelect>
                    </div>
                    {/* <div className="mt-4 ">
                      <CustomSelect
                        multiple={1}
                        label={"Classes (Select all that applies) *"}
                        name={"classes"}
                        // selected={campus.sections.split("|")}
                        id={"classes"}
                        title={"Select classes"}
                        options={classesList}
                        selected={teacherClasses}
                        setOptions={setClassesList}
                      ></CustomSelect>
                    </div> */}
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

export default AssignSchool;
