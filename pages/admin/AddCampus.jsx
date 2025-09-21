import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import { useNavigate, useParams } from "react-router-dom";
import { useModalContext } from "../../contexts/ModalContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSectionsContext } from "../../contexts/admin/SectionsContext";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import PageUpgradeWrapper from "../../components/PageUpgradeWrapper";
import CircularLoading from "../../components/CircularLoading";
import { usePlanContext } from "../../contexts/PlanContext";

function AddCampus() {

  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const params = useParams();
  const schoolId = params.id;
  const { sections, getSections } = useSectionsContext();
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
    else{
      getSections()
    }
  }, [sections]);

  const [addCampusForm, setAddCampusForm] = useState({
    name: "",
    sections: sections,
    mode: "",
    gender: "",
    school: schoolId,
  });
  useEffect(() => {
    if (schoolProfiles) {
      setSchool((_) => schoolProfiles.find((school) => school?.school?.id == schoolId)?.school);
    }
  }, [schoolProfiles]);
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
      url: "/academy/campuses",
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
          setSchoolProfiles((current) => response.profiles);

          navigate("/schools/campus/upload-photo", {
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

  const {plan} = usePlanContext()
  return (
    school ?
        <PageUpgradeWrapper
      element={
    <section className="md:p-5 p-2">
      {/* <div className="container border-b border-b-gray-200 pb-3 mb-10">
        <p className="text-lg">Add Campus</p>
      </div> */}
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
              {
                sections ?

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
                      label={"Campus Name"}
                      className=""
                      name="campus-name"
                      required
                      value={addCampusForm.name}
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
                      options={sectionsList}
                      onChange={(value) => {
                        setAddCampusForm((current) => ({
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
              :
              <CircularLoading />
              }
            </div>
          </div>
        </div>
      </div>
    </section>}
    plan={plan}
          text={'Upgrade now to add more campuses'}
      plans={[{ name: "free", limit: 1 },{ name: "basic", limit: -1 },{ name: "premium", limit: -1 }]}
      used={school.campuses.length}
    />
    :
    <CircularLoading />
  
  );
}

export default AddCampus;
