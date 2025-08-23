import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useNavigate, useParams } from "react-router-dom";
import { useGeolocated } from "react-geolocated";
import { useModalContext } from "../../contexts/ModalContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { CircularProgress } from "@mui/material";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import InputFileUpload from "../../components/InputFileUpload";
import { useSectionsContext } from "../../contexts/admin/SectionsContext";

function EditCampus() {
  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();

  const { user, setUser } = useUserContext();
  const { teacherProfiles, setReloadTeacherProfiles } =
    useTeacherProfilesContext();
  const [schools, setSchools] = useState(null);
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  const [campusSections, setCampusSections] = useState(null);
  const { sections } = useSectionsContext();
  const [sectionsList, setSectionsList] = useState("");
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
      {
        value: "mixed",
        title: "Mixed",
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

  const [EditCampusForm, setEditCampusForm] = useState({
    name: "",
    mode: "",
    gender: "",
    school_id: schoolId,
  });

  useEffect(() => {
    if (sections) {
      let sectionsList = [];
      sections.map((section, _) =>
        sectionsList.push({ value: section.id, title: section.name })
      );
      setSectionsList(() => ({ options: sectionsList }));
    }
  }, [sections]);

  useEffect(() => {
    if (campus) {
      let sectionsList = [];
      campus.sections.map((section, _) =>
        sectionsList.push({ value: section.id, title: section.name })
      );
      setCampusSections(() => ({ options: sectionsList }));

      setEditCampusForm((current) => ({
        ...current,
        name: campus?.name,
        mode: campus.mode,
        gender: campus.gender,
        campus_id: campus.id,
        school_id: schoolId,
        sections: campus.sections.map((section) => section.id),
      }));
    }
  }, [campus]);

  useEffect(() => {
    if (teacherProfiles) {
      setSchools(() =>
        teacherProfiles.school_profiles.map((profile) => profile.school)
      );
      setSchool(
        (_) =>
          teacherProfiles.school_profiles.filter(
            (schoolProfile) => schoolProfile.school.id == schoolId
          )[0]
      );
    }
  }, [teacherProfiles]);

  useEffect(() => {
    if (schools) {
      setSchool((_) => schools.filter((school) => school.id == schoolId)[0]);
    }
  }, [schools]);

  useEffect(() => {
    if (teacherProfiles) {
      setCampus(
        (_) =>
          teacherProfiles.school_profiles
            .filter((schoolProfile) => schoolProfile.school.id == schoolId)[0]
            .campuses?.filter((campus) => campus.campus.id == campusId)[0]
            .campus
      );
    }
  }, [teacherProfiles]);

  const navigate = useNavigate();

  useEffect(() => {
    setEditCampusForm((current) => ({ ...current, sections: sections }));
  }, [sections]);

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(EditCampusForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [EditCampusForm]);

  const submitEditCampusForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();
    PUT({
      url: "/admin/campuses",
      body: EditCampusForm,
    })
      .then((response) => {
        setIsLoading(() => false);

        if (response.status == "success") {
          toastMessage("success", "Campus edited successfully");
          setReloadTeacherProfiles((current) => !current);
          navigate(`/sms/teacher/campus/${schoolId}/${campusId}`);
        } else if (response.error) {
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
        <p className="text-lg">Edit Campus</p>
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
              Edit Campus
            </p>

            <div className="mt-4 p-3 w-full">
              {campus && campusSections != null ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitEditCampusForm}
                >
                  <div className="">
                    <div className="col-xl-12 mt-4 ">
                      <Input
                        type="text"
                        label={"Campus Name *"}
                        value={EditCampusForm.name}
                        className=""
                        name="campus-name"
                        required
                        onChange={(value) => {
                          setEditCampusForm((current) => ({
                            ...current,
                            name: value,
                          }));
                        }}
                      />
                    </div>

                    <div className="col-xl-12 mt-4 ">
                     
                        <CustomSelect
                          multiple={1}
                          label={"Sections"}
                          required
                          name={"sections"}
                          selected={campusSections.options.length? campusSections: false}
                          id={"sections"}
                          title={"Select Section"}
                          options={sectionsList}
                          onChange={(value) => {
                            setEditCampusForm((current) => ({
                              ...current,
                              sections: value,
                            }));
                          }}
                        ></CustomSelect>
                      
                    </div>
                    <div className="mt-4 ">
                      <CustomSelect
                        required
                        label={"Mode *"}
                        name={"mode"}
                        id={"mode"}
                        title={"Select Mode"}
                        options={modes}
                        setOptions={setModes}
                        selected={{ value: campus.mode, title: campus.mode }}
                        value={EditCampusForm.mode}
                        onChange={(value) => {
                          setEditCampusForm((current) => ({
                            ...current,
                            mode: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>
                    <div className="mt-4 ">
                      <CustomSelect
                        label={"Gender accepted *"}
                        name={"gender-accepted"}
                        id={"gender-accepted"}
                        title={"Select accepted gender(s)"}
                        options={gender}
                        setOptions={setGenders}
                        selected={{
                          value: campus.gender,
                          title: campus.gender,
                        }}
                        value={EditCampusForm.gender}
                        onChange={(value) => {
                          setEditCampusForm((current) => ({
                            ...current,
                            gender: value,
                          }));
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
                <div className="text-center">
                  <CircularProgress />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EditCampus;
