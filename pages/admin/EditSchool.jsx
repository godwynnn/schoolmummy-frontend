import React, { useEffect, useState } from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import { useNavigate, useParams } from "react-router-dom";
import { useGeolocated } from "react-geolocated";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { CircularProgress } from "@mui/material";
import { useSectionsContext } from "../../contexts/admin/SectionsContext";

function EditSchool() {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const params = useParams();
  const schoolId = params.id;
  const { sections, getSections } = useSectionsContext();
  const [sectionsList, setSectionsList] = useState(null);
  const [schoolSections, setSchoolSections] = useState(null);

  useEffect(() => {
    getSections();
  }, []);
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
  const [editSchoolForm, setEditSchoolForm] = useState({
    name: "",
    sections: "",
    motto: "",
    gender: "",
    mode: "",
    location: "",
    school_id: "",
  });

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        (_) =>
          schoolProfiles.find((school) => school.school.id == schoolId)?.school
      );
    }
  }, [schoolId, schoolProfiles]);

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
    if (school) {
      let sectionsList = [];
      school.sections.map((section, _) =>
        sectionsList.push({ value: section.id, title: section.name })
      );
      setSchoolSections(() => ({ options: sectionsList }));
      setEditSchoolForm((current) => ({
        // ...current,
        name: school?.name,
        mode: school?.mode,
        gender: school?.gender,
        location: school?.location,
        motto: school?.motto,
        school_id: school?.id,
      }));
    }
  }, [school]);

  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(editSchoolForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [editSchoolForm]);

  const submitEditSchoolForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();

    PUT({
      url: "/academy/schools",
      body: editSchoolForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "School edited successfully");
          setSchoolProfiles((current) => response.profiles);
          navigate(`/schools/${school.id}`);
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
      <div className="border-b border-b-gray-200 pb-3 mb-10 w-full">
        <p className="text-lg">Edit School</p>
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
              Edit School
            </p>

            <div className="mt-4 p-3 w-full">
              {school && schoolSections ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitEditSchoolForm}
                >
                  <div className="">
                    <div className="col-xl-12 mt-4 ">
                      <Input
                        type="text"
                        label={"School Name"}
                        value={editSchoolForm.name}
                        className=""
                        name="school-name"
                        required
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            name: value,
                          }));
                        }}
                      />
                    </div>
                    <div className="col-xl-12 mt-4 ">
                      <Input
                        type="text"
                        label={"School Motto"}
                        value={editSchoolForm.motto}
                        className=""
                        name="school-motto"
                        required
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            motto: value,
                          }));
                        }}
                      />
                    </div>
                    <div className="col-xl-12 mt-4 ">
                      <Input
                        type="text"
                        label={"School Location"}
                        value={editSchoolForm.location}
                        className=""
                        name="school-location"
                        required
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            location: value,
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
                          schoolSections.options.length ? schoolSections : false
                        }
                        id={"sections"}
                        title={"Select Section"}
                        options={sectionsList}
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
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
                        selected={school.mode}
                        value={editSchoolForm.mode}
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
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
                        id={"gender-accepted"}
                        title={"Select accepted gender(s)"}
                        options={gender}
                        setOptions={setGenders}
                        selected={school.gender}
                        value={editSchoolForm.gender}
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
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
                <p className="text-center">
                  <CircularProgress />
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EditSchool;
