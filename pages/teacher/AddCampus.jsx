import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import { useNavigate, useParams } from "react-router-dom";
import { useGeolocated } from "react-geolocated";
import { useModalContext } from "../../contexts/ModalContext";
import { useLoadingContext } from "../../contexts/LoadingContext";

function AddCampus() {
  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();

  const { user, setUser } = useUserContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const params = useParams();
  const schoolId = params.id;
  const [sections, setSections] = useState([
    {
      value: "creche",
      title: "Creche",
    },
    {
      value: "day care",
      title: "Day Care",
    },
    {
      value: "nursery",
      title: "Nursery",
    },
    {
      value: "primary",
      title: "Primary",
    },

    {
      value: "secondary",
      title: "Secondary",
    },
  ]);

  const [gender, setGenders] = useState([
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
  ]);

  const [modes, setModes] = useState([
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
  ]);
  const [addCampusForm, setAddCampusForm] = useState({
    name: "",
    sections: sections,
    mode: "",
    gender: "",
    photo: "",
    longitude: "",
    latitude: "",
    school: schoolId,
  });

  const { coords, isGeolocationAvailable, isGeolocationEnabled } =
    useGeolocated({
      positionOptions: {
        enableHighAccuracy: true,
      },
      userDecisionTimeout: 5000,
    });

  useEffect(() => {
    if (schools) {
      setSchool((_) => schools.filter((school) => school.id == schoolId)[0]);
    }
  }, [schools]);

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
      setAddCampusForm((current) => ({
        ...current,
        longitude: coords?.longitude,
        latitude: coords?.latitude,
      }));
    }
  }, [coords]);

  const navigate = useNavigate();

  useEffect(() => {
    setAddCampusForm((current) => ({ ...current, sections: sections }));
  }, [sections]);

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(addCampusForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setSubmitBtnStatus(() => true);
    else setSubmitBtnStatus(() => false);
  }, [addCampusForm]);

  const submitaddCampusForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();
    const createCampusFormData = new FormData();
    Object.entries(addCampusForm).forEach((entry) => {
      const [key, value] = entry;
      createCampusFormData.append(key, value);
    });
    createCampusFormData.append("photo", addCampusForm.logo);
    POST({
      url: "/academy/campuses",
      body: createCampusFormData,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    }).then((response) => {
        setIsLoading(() => false);
      if (response["status"] == "success") {
        toastMessage("success", "Campus created successfully");
        setSchools((current) => response.profiles);

        navigate("/schools");
      } else if (response["status"] == "error") {

        toastMessage("error", response["error"]);
      }
    }) .catch((error) => {
      toastMessage('error',error)
      setIsLoading(()=>false);
  });
  };

  return (
    <section className="">
      <div className="container border-b border-b-gray-200 pb-3 mb-10">
        <p className="text-lg">Add School</p>
      </div>
      <div className="mt-5">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 rounded-2xl"
            style={{
              maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">Add Campus</p>

            <div className="mt-2 rounded-5">
              <p className="mt-1 text-center">
                Add a campus to {school.name} so that students, parents and
                teachers can find it.
              </p>
            </div>

            <div className="mt-4 p-3">
              <form
                method="post"
                id="application-form"
                encType="multipart/form-data"
                className="register"
                onSubmit={submitaddCampusForm}
              >
                <div className="">
                  <div className="col-xl-12 mt-4 ">
                    <Input
                      type="text"
                      label={"Campus Name *"}
                      className=""
                      name="campus-name"
                      required
                      onChange={(value) => {
                        setAddCampusForm((current) => ({
                          ...current,
                          name: value,
                        }));
                      }}
                    />
                  </div>
                  <div className="col-xl-12 mt-4 ">
                    <CustomSelect
                      multiple={1}
                      label={"Sections (Select all that applies) *"}
                      name={"sections"}
                      id={"sections"}
                      title={"Select Section"}
                      options={sections}
                      setOptions={setSections}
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
                      value={addCampusForm.mode}
                      onChange={(value) => {
                        setAddCampusForm((current) => ({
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
                      value={addCampusForm.gender}
                      onChange={(value) => {
                        setAddCampusForm((current) => ({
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
                      value={addCampusForm.logo?.fileName}
                      onChange={(file) =>
                        setAddCampusForm((current) => ({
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AddCampus;
