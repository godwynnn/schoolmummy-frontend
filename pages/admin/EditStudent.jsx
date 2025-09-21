import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { GET, POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import { useNavigate, useParams } from "react-router-dom";
import { useGeolocated } from "react-geolocated";
import { useModalContext } from "../../contexts/ModalContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import CircularLoading from "../../components/CircularLoading";
import { UseCampusesContext } from "../../contexts/admin/CampusesContext";
import { UseStudentsContext } from "../../contexts/admin/StudentsContext";
import { UseClassesContext } from "../../contexts/ClassesContext";
import InputFileUpload from "../../components/InputFileUpload";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function EditStudent() {
  const params = useParams();
  const { campuses } = UseCampusesContext();
  const [campus, setCampus] = useState(false);
  const [studentProfile, setStudentProfle] = useState(null);
  const studentId = params.stid;
  const schoolId = params.scid;
  const { user, setUser } = useUserContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const [classesList, setClassesList] = useState(null);
  const { classes, getClasses } = UseClassesContext();
  const [gender, setGenders] = useState({
    options: [
      {
        value: "male",
        title: "Male",
      },
      {
        value: "female",
        title: "Female",
      },
    ],
  });

  const [modes, setModes] = useState({
    options: [
      {
        value: "day",
        title: "Day",
      },
      {
        value: "boarding",
        title: "Boarding",
      },
      {
        value: "both",
        title: "Both",
      },
    ],
  });

  useEffect(()=>{
    getClasses()
  },[])
  useEffect(() => {
    if (school) {
      setStudentProfle((_) => school.students.filter((studentProfile) => studentProfile.id == studentId)[0]);
    }
  }, [school, studentId]);

  useEffect(() => {
    if (schoolProfiles) {
      setSchool((_) => schoolProfiles.find((profile) => profile?.school?.id == schoolId)?.school);
    }
  }, [schoolProfiles, studentId]);

  useEffect(() => {
    if (campuses && studentProfile) {
      setCampus(
        (_) => studentProfile.campus
      );
    }
  }, [campuses, studentId, studentProfile]);

  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();

  const [EditStudentForm, setEditStudentForm] = useState({});

  // useEffect(() => {
  //   if (campus) {
  //     setSchool(
  //       (_) => schools.filter((school, _) => school.id == campus.school)[0]
  //     );
  //   }
  // }, [schools]);

  useEffect(() => {

    if (studentProfile) {
      setEditStudentForm((_) => ({
        first_name: studentProfile.user?.first_name,
        last_name: studentProfile.user?.last_name,
        current_class: studentProfile.current_class?.id,
        mode: studentProfile.student?.mode,
        gender: studentProfile.user?.gender,
        passport_photograph: "",
        campus: studentProfile.campus.id,
        user: studentProfile.user?.id,
        student_id: studentId,
        school_id:schoolId
      }));
    }
  }, [studentProfile]);

  useEffect(() => {
    if (classes) {
      let classesList = [];
      for (let i = 0; i < classes.length; i++) {
        classesList.push({
          value: classes[i].id,
          title: `${classes[i].section.name} ${classes[i].index}`,
        });
      }
      setClassesList((current) => ({ options: classesList }));
    }
  }, [classes]);
  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(EditStudentForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value && key != "passport_photograph") {
        // toastMessage("error", `${key} cannot be empty`);
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [EditStudentForm]);

  const submitEditStudentForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();
    const EditStudentFormData = new FormData();
    Object.entries(EditStudentForm).forEach((entry) => {
      const [key, value] = entry;
      EditStudentFormData.append(key, value);
    });
    EditStudentFormData.append(
      "passport_photograph",
      EditStudentForm.passport_photograph
    );
    PUT({
      url: "/academy/students",
      body: EditStudentFormData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Student's Profile edited successfully");
          setSchoolProfiles((current) => response.profiles);
          navigate(`/schools/student/profile/${studentProfile.school}/${studentProfile.id}`);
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
      {/* <div className="md:p-2 p-2">
        <p className="text-2xl font-semibold">
          <span className="font-semibold">Edit Student Profile </span>
        </p>
      </div> */}
      <div className="mt-20">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 w-full rounded-2xl flex-col flex items-center flex-1"
            style={{
              maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              Edit Student Profile
            </p>

            <div className="mt-4 p-3 w-full">
              {campus && classesList ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitEditStudentForm}
                >
                  <div className="">
                    <div className="col-xl-12 mt-4 ">
                      <Input
                        type="text"
                        label={"First Name"}
                        value={EditStudentForm.first_name}
                        className=""
                        placeholder={"Enter Student's First Name"}
                        name="first_name"
                        required
                        onChange={(value) => {
                          setEditStudentForm((current) => ({
                            ...current,
                            first_name: value,
                          }));
                        }}
                      />
                    </div>
                    <div className="col-xl-12 mt-4 ">
                      <Input
                        type="text"
                        label={"Last Name"}
                        value={EditStudentForm.last_name}
                        className=""
                        placeholder={"Enter Student's Last Name"}
                        name="last_name"
                        required
                        onChange={(value) => {
                          setEditStudentForm((current) => ({
                            ...current,
                            last_name: value,
                          }));
                        }}
                      />
                    </div>
                    <div className="col-xl-12 mt-4 ">
                      <Input
                        type="text"
                        label={"Campus"}
                        value={campus.name}
                        className=""
                        disabled={true}
                        name="campus-name"
                        required
                        onChange={(value) => {
                          setEditStudentForm((current) => ({
                            ...current,
                            name: value,
                          }));
                        }}
                      />
                    </div>

                    <div className="col-xl-12 mt-4 ">
                      <CustomSelect
                        multiple={0}
                        label={"Class"}
                        name={"class"}
                        id={"class"}
                        title={"Select Class"}
                        selected={{
                          value: studentProfile.current_class.id,
                          title: `${studentProfile.current_class.section.name} ${studentProfile.current_class.index}`,
                        }}
                        options={classesList}
                        onChange={(value) => {
                          setEditStudentForm((current) => ({
                            ...current,
                            current_class: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>

                    <div className="mt-4 ">
                      <CustomSelect
                        required
                        label={"Mode"}
                        name={"mode"}
                        id={"mode"}
                        title={"Select Mode"}
                        options={modes}
                        setOptions={setModes}
                        selected={{ value: studentProfile.student.mode, title: studentProfile.student.mode }}
                        value={EditStudentForm.mode}
                        onChange={(value) => {
                          setEditStudentForm((current) => ({
                            ...current,
                            mode: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>
                    <div className="mt-4 ">
                      <CustomSelect
                        label={"Gender"}
                        name={"gender-accepted"}
                        id={"gender-accepted"}
                        title={"Select gender"}
                        options={gender}
                        setOptions={setGenders}
                        value={EditStudentForm.gender}
                        selected={{
                          value: studentProfile.user.gender,
                          title: studentProfile.user.gender,
                        }}
                        onChange={(value) => {
                          setEditStudentForm((current) => ({
                            ...current,
                            gender: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-500  text-xs mt-4">
                        Student's Passport Photograph
                      </p>
                      <div className="mt-4 flex flex-col gap-3 items-center ">
                        <InputFileUpload
                          placeholder="Select Photo"
                          accept={".jpg,.png"}
                          onChange={(file) =>
                            setEditStudentForm((current) => ({
                              ...current,
                              passport_photograph: file,
                            }))
                          }
                        />
                        {studentProfile.student.passport_photograph && (
                          <>
                            <div className="relative flex items-center flex-col">
                              <img
                                className="md:w-32 md:h-32 h-20 w-20 rounded-full mx-auto"
                                src={ENDPOINT + studentProfile.student.passport_photograph}
                                alt="Profile picture"
                              />
                              <span className="bg-gray-100 text-black rounded-xl p-1 -top-12 relative text-center text-xs px-2">
                                Current
                              </span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className=" mt-10 text-center flex justify-center">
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

export default EditStudent;
