import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { POST, PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useNavigate, useParams } from "react-router-dom";
import { useGeolocated } from "react-geolocated";
import { useModalContext } from "../../contexts/ModalContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { CircularProgress } from "@mui/material";

function EditCampus() {
  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();

  const { user, setUser } = useUserContext();
  const { schools, setSchools } = useSchoolsContext();
  const [school, setSchool] = useState(false);
  const [campus, setCampus] = useState(false);
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;

  const [sections, setSections] = useState(["creche", "day care", "nursery", "primary", "secondary"]);

  const [gender, setGenders] = useState(["male", "female", "mixed"]);

  const [modes, setModes] = useState(["day", "boarding", , "both"]);
  const [EditCampusForm, setEditCampusForm] = useState({
    name: "",
    sections: sections,
    mode: "",
    gender: "",
    photo: "",
    longitude: "",
    latitude: "",
    school: schoolId,
    id: "",
  });

  useEffect(() => {
    if (schools) {
      setSchool((_) => schools.filter((school) => school.id == schoolId)[0]);
      if (campus) {
        setEditCampusForm((current) => ({
          ...current,
          name: campus?.name,
          mode: campus.mode,
          sections: campus.sections,
          gender: campus.gender,
          id: campus.id,
        }));
      }
    }
  }, [school, schools]);

  useEffect(() => {
    if (school) {
      setCampus(
        (_) => school.campuses?.filter((campus) => campus.id == campusId)[0]
      );
      setEditCampusForm((current) => ({
        ...current,
        name: campus?.name,
        mode: campus?.mode,
        sections: campus?.sections,
        gender: campus?.gender,
        id: campus?.id,
      }));
    }
  }, [school, schools,campus]);

  const { coords, isGeolocationAvailable, isGeolocationEnabled } =
    useGeolocated({
      positionOptions: {
        enableHighAccuracy: true,
      },
      userDecisionTimeout: 5000,
    });

  useEffect(() => {
    setModalStatus((current) => ({
      ...current,
      isOpen: true,
      title: "Location Permision Needed",
      content: (
        <>
          <div>
            <p>
              We need your Permision to access to your location. This is
              required to continue with this action.
            </p>
          </div>
        </>
      ),
    }));
  }, []);

  useEffect(() => {
    // alert(coords.longitude);
    if (coords?.longitude && coords?.latitude) {
      setEditCampusForm((current) => ({
        ...current,
        longitude: coords?.longitude,
        latitude: coords?.latitude,
      }));
    }
  }, [coords]);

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
    const editCampusFormData = new FormData();
    Object.entries(EditCampusForm).forEach((entry) => {
      const [key, value] = entry;
      editCampusFormData.append(key, value);
    });
    editCampusFormData.append("photo", EditCampusForm.logo);
    PUT({
      url: "/admin/campuses",
      body: editCampusFormData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Campus edited successfully");
          setSchools((current) => response.schools);
          navigate("/sms/admin/schools");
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
              {campus ? (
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
                      {campus.sections.split("|").length > 0 ? (
                        <CustomSelect
                          multiple={1}
                          label={"Sections (Select all that applies) *"}
                          name={"sections"}
                          selected={campus.sections.split("|")}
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
                        selected={campus.mode}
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
                        selected={campus.gender}
                        value={EditCampusForm.gender}
                        onChange={(value) => {
                          setEditCampusForm((current) => ({
                            ...current,
                            gender: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>
                    <div className="mt-4 ">
                      <Input
                        type="file"
                        label={"Upload Campus Photo *"}
                        className=""
                        name="campus-photo"
                        required
                        value={EditCampusForm.logo?.fileName}
                        onChange={(file) =>
                          setEditCampusForm((current) => ({
                            ...current,
                            photo: file,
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
