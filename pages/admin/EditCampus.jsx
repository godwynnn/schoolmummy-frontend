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
import { useSectionsContext } from "../../contexts/admin/SectionsContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";

function EditCampus() {
  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();
  const { setSnackBarContext } = useSnackBarContext();

  const { user, setUser } = useUserContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(null);
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  const { sections, getSections } = useSectionsContext();
  const [sectionsList, setSectionsList] = useState(null);
  const [campusSections, setCampusSections] = useState(null);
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

  useEffect(() => {
    getSections();
  }, []);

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

  const [EditCampusForm, setEditCampusForm] = useState({
    name: "",
    sections: "",
    mode: "",
    gender: "",
    school: schoolId,
    campus_id: campusId,
  });

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        (_) =>
          schoolProfiles.find((profile) => profile?.school?.id == schoolId)
            ?.school
      );
    }
  }, [school, schoolProfiles]);

  useEffect(() => {
    if (school) {
      setCampus(
        (_) => school.campuses?.filter((campus) => campus.id == campusId)[0]
      );
    }
  }, [school, schoolProfiles, campus]);

  useEffect(() => {
    if (campus) {
      setEditCampusForm((current) => ({
        ...current,
        name: campus?.name,
        mode: campus.mode,
        sections: campus.sections.map((section) => section.id),
        gender: campus.gender,
        campus_id: campus.id,
      }));
    }
  }, [campus]);

  const navigate = useNavigate();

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
      url: "/academy/campuses",
      body: EditCampusForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          // toastMessage("success", "Campus edited successfully");
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Campus edited",
          }));
          setSchoolProfiles((current) => response.profiles);
          navigate(`/schools/campus/${schoolId}/${campusId}`);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  document.title = "Edit Campus - SchoolMummy";
  return (
    <section className="md:p-5 p-2">
      {/* <div className="">
        <p className="text-xl font-semibold">Edit Campus</p>
      </div> */}
      <div className="mt-10">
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
                        label={"Campus Name"}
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
                        selected={
                          campusSections.options.length ? campusSections : false
                        }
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
                        label={"Mode"}
                        name={"mode"}
                        id={"mode"}
                        title={"Select Mode"}
                        options={modes}
                        setOptions={setModes}
                        selected={{
                          value: EditCampusForm.mode,
                          title: EditCampusForm.mode,
                        }}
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
                        label={"Gender accepted"}
                        name={"gender-accepted"}
                        required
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
                <CircularProgress />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EditCampus;
