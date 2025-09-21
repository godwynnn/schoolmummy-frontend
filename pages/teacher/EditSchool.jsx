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

function EditSchool() {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const params = useParams();
  const schoolId = params.id;

  const [sections, setSections] = useState([
    "creche",
    "day care",
    "nursery",
    "primary",
    "secondary",
  ]);

  const [gender, setGenders] = useState(["male", "female", "mixed"]);

  const [modes, setModes] = useState(["day", "boarding", , "both"]);
  const [EditSchoolForm, setEditSchoolForm] = useState({
    name: "",
    sections: sections,
    mode: "",
    gender: "",
    logo: "",
    // longitude: "",
    // latitude: "",
    id: "",
  });

  useEffect(() => {
    if (schools) {
      setSchool((_) => schools.filter((school) => school.id == schoolId)[0]);
    }
  }, [schoolId, schools]);

  useEffect(() => {
    if (school) {
      setEditSchoolForm((current) => ({
        ...current,
        name: school?.name,
        mode: school?.mode,
        sections: school?.sections,
        gender: school?.gender,
        id: school?.id,
      }));
    }
  }, [school]);

  const navigate = useNavigate();

  useEffect(() => {
    setEditSchoolForm((current) => ({ ...current, sections: sections }));
  }, [sections]);

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(EditSchoolForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [EditSchoolForm]);

  const submitEditSchoolForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();
    const editSchoolFormData = new FormData();
    Object.entries(EditSchoolForm).forEach((entry) => {
      const [key, value] = entry;
      editSchoolFormData.append(key, value);
    });
    editSchoolFormData.append("logo", EditSchoolForm.logo);
    PUT({
      url: "/academy/schools",
      body: editSchoolFormData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "School edited successfully");
          setSchoolProfiles((current) => response.profiles);
          navigate("/schools");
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
              {school ? (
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
                        label={"School Name *"}
                        value={EditSchoolForm.name}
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
                      {school.sections.split("|").length > 0 ? (
                        <CustomSelect
                          multiple={1}
                          label={"Sections (Select all that applies) *"}
                          name={"sections"}
                          selected={school.sections.split("|")}
                          id={"sections"}
                          title={"Select Section"}
                          options={sections}
                          setOptions={setSections}
                        ></CustomSelect>
                      ) : (
                        <CustomSelect
                          multiple={1}
                          label={"Sections (Select all that applies) *"}
                          name={"sections"}
                          id={"sections"}
                          title={"Select Section"}
                          options={sections}
                          setOptions={setSections}
                        ></CustomSelect>
                      )}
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
                        selected={school.mode}
                        value={EditSchoolForm.mode}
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
                        label={"Gender accepted *"}
                        name={"gender-accepted"}
                        id={"gender-accepted"}
                        title={"Select accepted gender(s)"}
                        options={gender}
                        setOptions={setGenders}
                        selected={school.gender}
                        value={EditSchoolForm.gender}
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            gender: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>
                    <div className="mt-4 ">
                      <Input
                        type="file"
                        label={"Upload School Logo *"}
                        className=""
                        name="school-logo"
                        required
                        value={EditSchoolForm.logo?.fileName}
                        onChange={(file) =>
                          setEditSchoolForm((current) => ({
                            ...current,
                            logo: file,
                          }))
                        }
                      />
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
