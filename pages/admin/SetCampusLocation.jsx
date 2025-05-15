import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import Select from "../../components/Select";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { UseSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useNavigate, useParams } from "react-router-dom";
import { useGeolocated } from "react-geolocated";
import { useModalContext } from "../../contexts/ModalContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSectionsContext } from "../../contexts/admin/SectionsContext";
import { UseConfirmContext } from "../../contexts/ConfirmDialogContext";

function AddCampus() {
  const {
    ModalStatus: { isOpen, onClose, content, title },
    setModalStatus,
  } = useModalContext();
  const { setConfirmStatus } = UseConfirmContext();

  const { user, setUser } = useUserContext();
  const { schools, setSchools } = UseSchoolsContext();
  const [school, setSchool] = useState(false);
  const params = useParams();
  const schoolId = params.id;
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

  useEffect(() => {
    if (sections) {
      let sectionsList = [];
      sections.map((section, _) =>
        sectionsList.push({ value: section.id, title: section.name })
      );
      setSectionsList(() => ({ options: sectionsList }));
    }
  }, [sections]);

  const [addCampusForm, setAddCampusForm] = useState({
    name: "",
    sections: sections,
    mode: "",
    gender: "",
    longitude: "",
    latitude: "",
    school: schoolId,
  });

  const { coords, isGeolocationAvailable, isGeolocationEnabled, getPosition } =
    useGeolocated({
      positionOptions: {
        enableHighAccuracy: true,
      },
      watchPosition: true,
      userDecisionTimeout: 5000,
      suppressLocationOnMount:true,
    });

  useEffect(() => {
    if (schools) {
      setSchool((_) => schools.filter((school) => school.id == schoolId)[0]);
    }
  }, [schools]);

  useEffect(() => {
    setConfirmStatus(() => ({
      onAccept: getPosition,
      isOpen: true,
      title: "Location Permision Needed",
      message: (
        <p>
          We need your Permision to access your location. This is required to
          continue with this action.
        </p>
      ),
      status: "danger",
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

    POST({
      url: "/admin/campuses",
      body: addCampusForm,
      headersObj: {
        Accept: "application/json",
        "content-type": "multipart/form-data",
      },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Campus created successfully");
          setSchools((current) => response.schools);

          navigate("/admin/campus/upload-photo", {
            state: { school_id: schoolId, campus_id: response.campus.id },
          });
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
            <p className="text-center text-2xl font-semibold mt-5">
              Add Campus
            </p>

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
                    <Select
                      multiple={1}
                      label={"Sections (Select all that applies) *"}
                      name={"sections"}
                      id={"sections"}
                      title={"Select Section"}
                      options={sectionsList}
                      onChange={(value) => {
                        setAddCampusForm((current) => ({
                          ...current,
                          sections: value,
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
                      value={addCampusForm.mode}
                      onChange={(value) => {
                        setAddCampusForm((current) => ({
                          ...current,
                          mode: value,
                        }));
                      }}
                    ></Select>
                  </div>
                  <div className="mt-4 ">
                    <Select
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
                    ></Select>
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
