import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSchoolsContext } from "../../contexts/business/school/schoolsContext";
import { ENDPOINT } from "../../utils/env";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";

function AssignClass() {
  const { schools, setSchools } = useSchoolsContext();
  const [school, setSchool] = useState(null);
  const [teacherSchool, setTeacherSchool] = useState(null);
  const params = useParams();
  const teacherId = params.tid;
  const schoolId = params.sid;
  const [teacherClasses, setTeacherClasses] = useState(null);
  const [teacherCampuses, setTeacherCampuses] = useState(null);
  const [assignClassForm, setAssignClassForm] = useState({
    // campus_id: "",
    class_ids: "",
    teacher_id: teacherId,
    school_id: schoolId,
  });

  document.title = "Assign Class - SchoolMummy";
  useEffect(() => {
    if (teacherSchool && school) {
      let campusesList = [];
      teacherSchool.teacher_campus_profiles?.forEach((cp) => {
        let campus = school.campuses.find((c) => c.id == cp.campus);
        campusesList.push({
          value: campus.id,
          title: campus.name,
        });
      });

      setTeacherCampuses(() => campusesList);
    }
  }, [teacherSchool, school]);

  useEffect(() => {
    if (schools) {
      setSchool(() =>
        schools.find((profile, _) => profile.id == schoolId)
      );
    }
  }, [schools]);

  useEffect(() => {
    if (school) {
      setAssignClassForm((current) => ({ ...current, school_id: school.id }));
    }
  }, [school]);

  useEffect(() => {
    if (school) {
      setAssignClassForm((current) => ({ ...current, school_id: school.id }));
      setTeacherSchool(
        school.teacher_school_profiles.find((tsp) => tsp.user.id == teacherId)
      );
    }
  }, [school]);

  // useEffect(() => {
  //   submitRequest({
  //     url: "/academy/teacher-school-profile",
  //     method: "GET",
  //     params: { teacher_id: teacherId, school_id: schoolId },
  //     setIsLoading,
  //     onSuccess: (response) => {
  //       setTeacherSchool(() => response.profile);
  //     },
  //     onError: (err) => {
  //       toastMessage("error", err?.error || "Failed to get teacher profiles");
  //     },
  //   });
  // }, []);

  useEffect(() => {
    if (teacherSchool) {
      // setAssignClassForm((current) => ({ ...current, teacher_id: teacherSchool.teacherSchool }));
      if (teacherSchool.teacher_class_profiles.length > 0) {
        let classesList = [];
        for (
          let i = 0;
          i < teacherSchool.teacher_class_profiles.length;
          i++
        ) {
          classesList.push(
            teacherSchool.teacher_class_profiles[i].school_class.id
          );
        }
        setTeacherClasses((current) => classesList);
      }
    }
  }, [teacherSchool]);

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
          setSchools((current) => response.profiles);
          navigate(`/business/school/assign/subject/${schoolId}/${teacherId}`);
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
              {teacherSchool && school && teacherCampuses ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitAssignClassForm}
                >
                  <div className="">
                    <div className="w-full">
                      {teacherSchool.avatar ? (
                        <img
                          className="md:w-24 md:h-24 h-20 w-20 mx-auto rounded-full"
                          src={ENDPOINT + teacherSchool.avatar}
                          alt={teacherSchool.user.first_name}
                        />
                      ) : (
                        <div className="md:w-20 md:h-20 h-16 w-16 rounded-full mx-auto bg-green-200 items-center justify-center flex">
                          <span className="text-4xl">
                            {teacherSchool?.user?.first_name[0]}
                          </span>
                        </div>
                      )}

                      <h2 className="text-center sm:text-2xl font-semibold mt-3">
                        {" "}
                        {teacherSchool.user.first_name}{" "}
                        {teacherSchool.user.last_name}
                      </h2>
                    </div>
                    {teacherCampuses.length ?
                      <div className=" mt-4 ">
                        <CustomSelect
                          label={"Select Campus"}
                          name={"campus"}
                          id={"campus"}
                          title={"Select Campus"}
                          options={teacherCampuses}
                          // selected={teacherCampuses}
                          value={assignClassForm.campus_id}
                          onChange={(value) =>
                            setAssignClassForm((current) => ({
                              ...current,
                              campus_id: value,
                            }))
                          }
                        ></CustomSelect>
                      </div>
                      : false
                    }

                    <div className="mt-4 ">
                      <CustomSelect
                        multiple={1}
                        label={"Classes (Select all that applies) *"}
                        name={"classes"}
                        // selected={campus.sections.split("|")}
                        id={"classes"}
                        title={"Select classes"}
                        options={school.classes.map((cls) => ({
                          title: cls.name,
                          value: cls.id,
                        }))}
                        value={assignClassForm.class_ids}
                        // selected={teacherClasses}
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
