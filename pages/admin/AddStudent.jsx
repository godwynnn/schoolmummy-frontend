import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import { useNavigate, useParams } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import CircularLoading from "../../components/CircularLoading";
import InputFileUpload from "../../components/InputFileUpload";
import PageUpgradeWrapper from "../../components/PageUpgradeWrapper";
import { usePlanContext } from "../../contexts/PlanContext";

function AddStudent() {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const {plan} = usePlanContext()
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  const [classesList, setClassesList] = useState([]);
  const [allClasses, setAllClasses] = useState("");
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

  const [AddStudentForm, setAddStudentForm] = useState({
    first_name: "",
    last_name: "",
    current_class: "",
    mode: "",
    gender: "",
    passport_photograph: "",
    campus: campusId,
  });

  useEffect(() => {
    if (schoolProfiles) {
      setSchool((_) => schoolProfiles.find((profile) => profile?.school?.id == schoolId)?.school);
    }
  }, [school, schoolProfiles]);

  useEffect(() => {
    if (school) {
      setCampus(
        (_) => school.campuses?.filter((campus) => campus.id == campusId)[0]
      );
      setAddStudentForm((current) => ({
        ...current,
        campus: campus?.id,
      }));
    }
  }, [school, schoolProfiles, campus, campusId]);

  useEffect(() => {
    GET({ url: "/academy/classes" })
      .then((response) => {
        if (response.status == "success") {
          setAllClasses(() => response.classes);
          let classes = [];

          for (let i = 0; i < response.classes.length; i++) {
            classes.push(
              `${response.classes[i].section.name} ${response.classes[i].index} `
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
  }, [school, schoolProfiles, campus, campusId]);

  useEffect(() => {
    if (allClasses.length > 0) {
      setClassesList(() => ({
        options: allClasses.map((_class, _) => ({
          value: _class.id,
          title: `${_class.section.name} ${_class.index}`,
        })),
      }));
    }
  }, [allClasses]);

  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(AddStudentForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [AddStudentForm]);

  const submitAddStudentForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();
    const AddStudentFormData = new FormData();
    Object.entries(AddStudentForm).forEach((entry) => {
      const [key, value] = entry;
      AddStudentFormData.append(key, value);
    });
    AddStudentFormData.append(
      "passport_photograph",
      AddStudentForm.passport_photograph
    );

    POST({
      url: "/academy/students",
      body: AddStudentFormData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Student added successfully");
          setSchoolProfiles((current) => response.profiles);
          navigate(`/schools/campus/${campus?.school}/${campus?.id}`);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  document.title = `Add Student - SchoolMummy`;
  return campus ? (
    // <PageUpgradeWrapper
    //   element={
        <section className="md:p-5 p-2">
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
                  <form
                    method="post"
                    id="application-form"
                    encType="multipart/form-data"
                    className="register"
                    onSubmit={submitAddStudentForm}
                  >
                    <div className="">
                      <div className="col-xl-12 mt-4 ">
                        <Input
                          type="text"
                          label={"First Name"}
                          value={AddStudentForm.first_name}
                          className=""
                          placeholder={"Enter Student's First Name"}
                          name="first_name"
                          required
                          onChange={(value) => {
                            setAddStudentForm((current) => ({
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
                          value={AddStudentForm.last_name}
                          className=""
                          placeholder={"Enter Student's Last Name"}
                          name="last_name"
                          required
                          onChange={(value) => {
                            setAddStudentForm((current) => ({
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
                            setAddStudentForm((current) => ({
                              ...current,
                              name: value,
                            }));
                          }}
                        />
                      </div>

                      <div className="col-xl-12 mt-4 ">
                        <CustomSelect
                          required
                          multiple={0}
                          label={"Class"}
                          name={"class"}
                          id={"class"}
                          title={"Select Class"}
                          options={classesList}
                          onChange={(value) => {
                            // let chosenClass = value?.split(" ");
                            // let currentClass = allClasses.filter(
                            //   (selectedClass, _) =>
                            //     selectedClass.index == chosenClass[1] &&
                            //     selectedClass.section.name == chosenClass[0]
                            // )[0];
                            // if (currentClass)
                            setAddStudentForm((current) => ({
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
                          value={AddStudentForm.mode}
                          onChange={(value) => {
                            setAddStudentForm((current) => ({
                              ...current,
                              mode: value,
                            }));
                          }}
                        ></CustomSelect>
                      </div>
                      <div className="mt-4 ">
                        <CustomSelect
                          label={"Gender"}
                          required
                          name={"gender-accepted"}
                          id={"gender-accepted"}
                          title={"Select gender"}
                          options={gender}
                          setOptions={setGenders}
                          value={AddStudentForm.gender}
                          onChange={(value) => {
                            setAddStudentForm((current) => ({
                              ...current,
                              gender: value,
                            }));
                          }}
                        ></CustomSelect>
                      </div>
                      <div className="mt-4 border border-neutral-300 p-3 rounded-md">
                        <p className="text-sm text-gray-600">
                          Passport Photograph
                        </p>

                        <div className="flex flex-col items-center justify-center mt-5">
                          {AddStudentForm.passport_photograph && (
                            <img
                              className="h-50"
                              src={`${
                                AddStudentForm.passport_photograph
                                  ? URL.createObjectURL(
                                      AddStudentForm.passport_photograph
                                    )
                                  : ENDPOINT +
                                    AddStudentForm.passport_photograph
                              }`}
                            />
                          )}

                          <div className="mt-4 ">
                            <InputFileUpload
                              placeholder="Select Passport Photograph"
                              accept={".jpg,.png"}
                              onChange={(file) =>
                                setAddStudentForm((current) => ({
                                  ...current,
                                  passport_photograph: file,
                                }))
                              }
                            />
                          </div>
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
                </div>
              </div>
            </div>
          </div>
        </section>
    //   }
    //   text={'Upgrade now to add more students'}
    //   plans={[{ name: "free", limit: 100 },{ name: "basic", limit: -1 },{ name: "premium", limit: -1 }]}
    //   used={campus.students.length}
    //   plan={plan}
    // />
  ) : (
    <CircularLoading />
  );
}

export default AddStudent;
