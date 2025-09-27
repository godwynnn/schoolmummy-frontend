import { getData } from "country-list";
import { useEffect, useState } from "react";
import ReactCountryFlag from "react-country-flag";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import CustomSelect from "../../components/CustomSelect";
import Input from "../../components/Input";
import InputFileUpload from "../../components/InputFileUpload";
import PageUpgradeWrapper from "../../components/PageUpgradeWrapper";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { usePlanContext } from "../../contexts/PlanContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { useUserContext } from "../../contexts/UserContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";

function AddSchool() {
  const { user } = useUserContext();
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const navigate = useNavigate();
  const countries = Object.entries(getData()).map(([code, country]) => ({
    value: country.name,
    title: (
      <span>
        <ReactCountryFlag
          countryCode={country.code}
          svg
          style={{ marginRight: 8 }}
        />
        {country.name}
      </span>
    ),
  }));

  // const [sectionsList, setSectionsList] = useState([
  //   {
  //     value: "creche",
  //     title: "Creche",
  //   },
  //   {
  //     value: "day care",
  //     title: "Day Care",
  //   },
  //   {
  //     value: "nursery",
  //     title: "Nursery",
  //   },

  //   {
  //     value: "primary",
  //     title: "Primary",
  //   },

  //   {
  //     value: "secondary",
  //     title: "Secondary",
  //   },
  // ]);

  // useEffect(() => {
  //   if (sections) {
  //     let sectionsList = [];
  //     sections.map((section, _) =>
  //       sectionsList.push({ value: section.id, title: section.name })
  //     );
  //     setSectionsList(() => ({ options: sectionsList }));
  //   } else {
  //     getSections();
  //   }
  // }, [sections]);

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

  const [categories, setCategories] = useState([
    {
      value: "basic",
      title: "Basic Education (Nursery - Secondary)",
    },
    {
      value: "university",
      title: "University",
    },
    {
      value: "polytechnic",
      title: "Polytechnic",
    },
    {
      value: "college",
      title: "College",
    },
    {
      value: "other",
      title: "Other",
    },
  ]);

  const [addSchoolForm, setAddSchoolForm] = useState({
    name: "",
    category: "",
    motto: "",
    gender: "",
    logo: "",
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

  const { isLoading, setIsLoading } = useLoadingContext();
  const { setSnackBarContext } = useSnackBarContext();

  const submitAddSchoolForm = async (e) => {
    e.preventDefault();
    setIsLoading(() => true);

    submitRequest({
      url: "/academy/schools/",
      data: addSchoolForm,
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(() => false);

        if (response["status"] == "success") {
          setSnackBarContext(() => ({
            isOpen: true,
            message: "School added",
          }));
          setSchoolProfiles((_) => response.profiles);
          navigate(`/schools/setup/${response.school.id}`);
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      },
      onError: (error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      },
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
                <div className="flex-col flex items-center">
                  <div className="w-[80%]">
                    <p className="text-center text-2xl font-semibold mt-5">
                      Add School
                    </p>

                    <p className="mt-1 text-center text-gray-500 text-sm">
                      Setup your school so that students, parents and teachers
                      can find it.
                    </p>
                  </div>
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
                      {/* <div className="col-xl-12 mt-4 ">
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
                      </div> */}

                      <div className="col-xl-12 mt-4 ">
                        <CustomSelect
                          required
                          label={"Country"}
                          name={"country"}
                          id={"country"}
                          title={"Select country"}
                          options={countries}
                          onChange={(value) => {
                            setAddSchoolForm((current) => ({
                              ...current,
                              country: value,
                            }));
                          }}
                        ></CustomSelect>
                      </div>
                      <div className="mt-4 ">
                        <CustomSelect
                          required
                          label={"Category *"}
                          name={"category"}
                          id={"category"}
                          title={"Select Category"}
                          options={categories}
                          setOptions={setCategories}
                          value={addSchoolForm.category}
                          onChange={(value) => {
                            setAddSchoolForm((current) => ({
                              ...current,
                              category: value,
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
                      <div className="flex flex-col items-center justify-center mt-10">
                        {/* {addSchoolForm.logo && (
                          <img
                            className="h-50"
                            src={`${
                              addSchoolForm.logo
                                ? URL.createObjectURL(addSchoolForm.logo)
                                : ENDPOINT + addSchoolForm.logo
                            }`}
                          />
                        )} */}

                        <div className="mt-4 ">
                          <InputFileUpload
                            placeholder="Select Logo"
                            accept={".jpg,.png"}
                            onChange={(file) =>
                              setAddSchoolForm((current) => ({
                                ...current,
                                logo: file,
                              }))
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <p className=" mt-10 text-center">
                      <Button
                        // className=""
                        disabled={btnDisabled || isLoading}
                        variant={"filled"}
                        text={"Save and proceed"}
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
      used={
        schoolProfiles.filter((profile) => profile.school.user.id == user.id)
          ?.length
      }
    />
  ) : (
    <CircularLoading />
  );
}

export default AddSchool;
