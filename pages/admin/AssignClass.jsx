import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useNavigate, useParams } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useTeacherSchoolProfilesContext } from "../../contexts/admin/TeacherSchoolProfilesContext";
import { UseClassesContext } from "../../contexts/admin/ClassesContext";
import CircularLoading from "../../components/CircularLoading";
import { ENDPOINT } from "../../utils/env";
import { UseCampusesContext } from "../../contexts/admin/CampusesContext";

function AssignClass() {
  const { user, setUser } = useUserContext();
  const { campuses } = UseCampusesContext();
  const { schools, setSchools } = useSchoolsContext();
  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
  const [teacherSchoolProfile, setTeacherSchoolProfile] = useState(null);
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const params = useParams();
  const teacherId = params.tid;
  const schoolId = params.sid;
  const [classesList, setClassesList] = useState("");
  const [campusesList, setCampusesList] = useState("");
  const { classes } = UseClassesContext();
  const [teacherClasses, setTeacherClasses] = useState(null);
  const [teacherCampuses, setTeacherCampuses] = useState(null);
  const [assignClassForm, setAssignClassForm] = useState({
    campus_id: "",
    class_ids: "",
    teacher_id: teacherId,
    school_id: "",
  });

  useEffect(() => {
    if (teacherSchoolProfile) {
      let campusesList = [];
      teacherSchoolProfile.campus_profiles.forEach((campus) =>
        campusesList.push({ value: campus.campus.id, title: campus.campus.name })
      );

      setTeacherCampuses(() => ({ options: campusesList }));
    }
  }, [teacherSchoolProfile]);

  useEffect(() => {
    if (schools && teacherSchoolProfile) {
      setSchool(
        () =>
          schools.filter(
            (school, _) => school.id == teacherSchoolProfile.school
          )[0]
      );
    }
  }, [schools, teacherSchoolProfile]);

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
  }, [teacherSchoolProfile]);

  useEffect(() => {
    if (teacherSchoolProfiles) {
      setTeacherSchoolProfile(
        () =>
          teacherSchoolProfiles.filter(
            (teacherSchoolProfile, _) =>
              teacherSchoolProfile.id == teacherId &&
              teacherSchoolProfile.school == schoolId
          )[0]
      );
    }
  }, [teacherSchoolProfiles]);

  useEffect(() => {
    if (teacherSchoolProfile) {
      // setAssignClassForm((current) => ({ ...current, teacher_id: teacherSchoolProfile.teacherSchoolProfile }));
      if (teacherSchoolProfile.class_profiles.length > 0) {
        let classesList = [];
        for (let i = 0; i < teacherSchoolProfile.class_profiles.length; i++) {
          classesList.push({
            value: teacherSchoolProfile.class_profiles[i].class.id,
            title: `${teacherSchoolProfile.class_profiles[i].class.section.name} ${teacherSchoolProfile.class_profiles[i].class.index}`,
          });
        }
        setTeacherClasses((current) => ({ options: classesList }));
      }
    }
  }, [teacherSchoolProfile]);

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
      url: "/admin/teacher/assign-class",
      body: assignClassForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Class assigned successfully");
          setSchools((current) => response.schools);
          navigate(`/schools/assign/subject/${schoolId}/${teacherSchoolProfile.id}`);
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
    <section className=" md:p-5 p-3">
      {/* <div className="">
        <p className="text-xl font-semibold">Assign Class</p>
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
              Assign Teacher to Class
            </p>

            <div className="mt-4 p-3 w-full">
              {teacherSchoolProfile && classesList && teacherCampuses ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitAssignClassForm}
                >
                  <div className="">
                    <div className="w-full">
                      {teacherSchoolProfile.avatar ? (
                        <img
                          className="md:w-24 md:h-24 h-20 w-20 mx-auto rounded-full"
                          src={ENDPOINT + teacherSchoolProfile.avatar}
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
                        options={teacherCampuses}
                        // selected={teacherCampuses}
                        onChange={(value) =>
                          setAssignClassForm((current) => ({
                            ...current,
                            campus_id: value,
                          }))
                        }
                      ></CustomSelect>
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
                        onChange={(value) =>
                          setAssignClassForm((current) => ({
                            ...current,
                            class_ids: value,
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

export default AssignClass;
