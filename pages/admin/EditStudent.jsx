import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import Select from "../../components/Select";
import { GET, POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useNavigate, useParams } from "react-router-dom";
import { useGeolocated } from "react-geolocated";
import { useModalContext } from "../../contexts/ModalContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import CircularLoading from "../../components/CircularLoading";
import { UseCampusesContext } from "../../contexts/admin/CampusesContext";
import { UseStudentsContext } from "../../contexts/admin/StudentsContext";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function EditStudent() {
  const params = useParams();
  const { students } = UseStudentsContext();
  const { campuses } = UseCampusesContext();
  const [campus, setCampus] = useState(false);
  const [student, setStudent] = useState(false);
  const studentId = params.id;
  const { user, setUser } = useUserContext();
  const { schools, setSchools } = useSchoolsContext();
  const [school, setSchool] = useState(false);
  const [gender, setGenders] = useState(["male", "female"]);
  const [classes, setClasses] = useState([]);
  const [allClasses, setAllClasses] = useState([]);
  const [modes, setModes] = useState(["day", "boarding"]);
  useEffect(() => {
    if (students) {
      setStudent(
        (_) => students.filter((student) => student.id == studentId)[0]
      );
    }
  }, [students, studentId]);

  useEffect(() => {
    if (campuses) {
      setCampus(
        (_) => campuses.filter((campus, _) => campus.id == student.campus)[0]
      );
    }
  }, [campuses, studentId, student]);

  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();

  const [EditStudentForm, setEditStudentForm] = useState({
    first_name: student.user.first_name,
    last_name: student.user.last_name,
    current_class:
      student.current_class?.section.name + " " + student.current_class?.index,
    mode: student.mode,
    gender: student.gender,
    passport_photograph: "",
    campus: student.campus,
  });

  useEffect(() => {
    if (campus) {
      setSchool(
        (_) => schools.filter((school, _) => school.id == campus.school)[0]
      );
    }
  }, [schools]);

  useEffect(() => {
    if (student) {
      setEditStudentForm((_) => ({
        first_name: student.user.first_name,
        last_name: student.user.last_name,
        current_class: student.current_class.id,
        mode: student.mode,
        gender: student.gender,
        passport_photograph: "",
        campus: student.campus,
        user: student.user,
        id: student.user,
      }));
    }
  }, [student]);
  console.log(EditStudentForm);
  useEffect(() => {
    GET({ url: "/academy/classes" })
      .then((response) => {
        if (response.status == "success") {
          setAllClasses(() => response.classes);
          let classes = [];

          for (let i = 0; i < response.classes.length; i++) {
            classes.push(
              `${response.classes[i].section.name} ${response.classes[i].index}`
            );
          }
          if (classes.length > 0) setClasses(() => classes);
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);

  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(EditStudentForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value && key != 'passport_photograph') {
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
    console.log(EditStudentFormData);
    PUT({
      url: "/admin/students",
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
          setSchools((current) => response.schools);
          navigate(`/admin/student/profile/${student.id}`);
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
        <p className="text-lg">Edit Student Profile</p>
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
              Add Student
            </p>

            <div className="mt-4 p-3 w-full">
              {campus && classes ? (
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
                        label={"First Name *"}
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
                        label={"Last Name *"}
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
                        label={"Campus *"}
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
                      <Select
                        multiple={0}
                        label={"Class *"}
                        name={"class"}
                        id={"class"}
                        title={"Select Class"}
                        selected={`${student.current_class?.section.name} ${student.current_class?.index}`}
                        options={classes}
                        onChange={(value) => {
                          let chosenClass = value?.split(" ");
                          let currentClass = allClasses.filter(
                            (selectedClass, _) =>
                              selectedClass.index == chosenClass[1] &&
                              selectedClass.section.name == chosenClass[0]
                          )[0];
                          if (currentClass)
                            setEditStudentForm((current) => ({
                              ...current,
                              current_class: currentClass.id,
                            }));
                        }}
                      ></Select>
                    </div>

                    <div className="mt-4 ">
                      <Select
                        required
                        label={"Mode *"}
                        name={"mode"}
                        id={"mode"}
                        title={"Select Mode"}
                        options={modes}
                        setOptions={setModes}
                        selected={EditStudentForm.mode}
                        value={EditStudentForm.mode}
                        onChange={(value) => {
                          setEditStudentForm((current) => ({
                            ...current,
                            mode: value,
                          }));
                        }}
                      ></Select>
                    </div>
                    <div className="mt-4 ">
                      <Select
                        label={"Gender *"}
                        name={"gender-accepted"}
                        id={"gender-accepted"}
                        title={"Select gender"}
                        options={gender}
                        setOptions={setGenders}
                        value={EditStudentForm.gender}
                        selected={EditStudentForm.gender}
                        onChange={(value) => {
                          setEditStudentForm((current) => ({
                            ...current,
                            gender: value,
                          }));
                        }}
                      ></Select>
                    </div>
                    <div className="mt-4 ">
                      {student.passport_photograph && (
                        <>
                          <p>Current Passport Photograph</p>
                          <img
                            className="md:w-32 md:h-32 h-20 w-20 rounded-full mx-auto"
                            src={ENDPOINT + student.passport_photograph}
                            alt="Profile picture"
                          />
                        </>
                      )}

                      <Input
                        type="file"
                        label={"Upload another Passport Photograph *"}
                        className=""
                        name="passport_photograph"
                        
                        value={EditStudentForm.passport_photograph?.fileName}
                        onChange={(file) =>
                          setEditStudentForm((current) => ({
                            ...current,
                            passport_photograph: file,
                          }))
                        }
                      />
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
