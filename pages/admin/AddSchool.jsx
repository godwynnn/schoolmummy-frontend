import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import Link from "../../components/LinkButton";
import Input from "../../components/Input";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSectionsContext } from "../../contexts/admin/SectionsContext";
import PageUpgradeWrapper from "../../components/PageUpgradeWrapper";
import CircularLoading from "../../components/CircularLoading";
import { usePlanContext } from "../../contexts/PlanContext";

function AddSchool() {
  const { user, setUser } = useUserContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const navigate = useNavigate();
  const { sections, getSections } = useSectionsContext();
  const [sectionsList, setSectionsList] = useState([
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

  useEffect(() => {
    if (sections) {
      let sectionsList = [];
      sections.map((section, _) =>
        sectionsList.push({ value: section.id, title: section.name })
      );
      setSectionsList(() => ({ options: sectionsList }));
    } else {
      getSections();
    }
  }, [sections]);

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

  const [addSchoolForm, setAddSchoolForm] = useState({
    name: "",
    sections: "",
    mode: "",
    motto: "",
    location: "",
    gender: "",
    user: user?.user,
  });
  const [btnDisabled, setBtnStatus] = useState(true);

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(addSchoolForm).forEach((entry) => {
      const [key, value] = entry;
      if (!value) {
        emptyFields++;
      }
    });

    if (emptyFields) setBtnStatus(() => true);
    else setBtnStatus(() => false);
  }, [addSchoolForm]);

  const { setIsLoading } = useLoadingContext();

  const submitAddSchoolForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);

    POST({
      url: "/academy/schools",
      body: addSchoolForm,
    })
      .then((response) => {
        setIsLoading(() => false);

        if (response["status"] == "success") {
          toastMessage("success", "School created successfully");
          setSchoolProfiles((_) => response.profiles);
          navigate(`/schools/upload-logo/${response.school.id}`);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  const { plan } = usePlanContext();
  return schoolProfiles != null ? (
    <PageUpgradeWrapper
      element={
        <section className="md:p-5 p-2">
          <div className="mt-5">
            <div className="flex items-center flex-col">
              <div className="border-gray-300 border p-4 rounded-2xl md:w-lg">
                <p className="text-center text-2xl font-semibold mt-5">
                  Add School
                </p>

                <div className="mt-2 rounded-5">
                  <p className="mt-1 text-center">
                    Setup your school so that students, parents and teachers can
                    find it.
                  </p>
                </div>

                <div className="mt-4 p-3">
                  <form
                    method="post"
                    id="application-form"
                    encType="multipart/form-data"
                    className="register"
                    onSubmit={submitAddSchoolForm}
                  >
                    <div className="">
                      <div className="col-xl-12 mt-4 ">
                        <Input
                          type="text"
                          label={"School Name"}
                          className=""
                          name="school-name"
                          required
                          value={addSchoolForm.name}
                          onChange={(value) => {
                            setAddSchoolForm((current) => ({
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
                          value={addSchoolForm.motto}
                          className=""
                          name="school-motto"
                          required
                          onChange={(value) => {
                            setAddSchoolForm((current) => ({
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
                          value={addSchoolForm.location}
                          className=""
                          name="school-location"
                          required
                          onChange={(value) => {
                            setAddSchoolForm((current) => ({
                              ...current,
                              location: value,
                            }));
                          }}
                        />
                      </div>

                      <div className="col-xl-12 mt-4 ">
                        <CustomSelect
                          required
                          multiple={1}
                          label={"Sections"}
                          name={"sections"}
                          id={"sections"}
                          title={"Select Section"}
                          options={sectionsList}
                          onChange={(value) => {
                            setAddSchoolForm((current) => ({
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
                          value={addSchoolForm.mode}
                          onChange={(value) => {
                            setAddSchoolForm((current) => ({
                              ...current,
                              mode: value,
                            }));
                          }}
                        ></CustomSelect>
                      </div>
                      <div className="mt-4 ">
                        <CustomSelect
                          required
                          label={"Gender accepted *"}
                          name={"gender-accepted"}
                          id={"gender-accepted"}
                          title={"Select accepted gender(s)"}
                          options={gender}
                          setOptions={setGenders}
                          value={addSchoolForm.gender}
                          onChange={(value) => {
                            setAddSchoolForm((current) => ({
                              ...current,
                              gender: value,
                            }));
                          }}
                        ></CustomSelect>
                      </div>
                    </div>

                    <p className=" mt-10 text-center">
                      <Button
                        // className=""
                        disabled={btnDisabled}
                        variant={"filled"}
                        text={"Submit"}
                      />
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      }
      text={"Upgrade now to add more schools"}
      plan={plan}
      plans={[
        { name: "free", limit: 1 },
        { name: "basic", limit: 1 },
        { name: "premium", limit: -1 },
      ]}
      used={schoolProfiles.filter((profile)=>profile.school.user.id == user.id)?.length}
    />
  ) : (
    <CircularLoading />
  );
}

export default AddSchool;
