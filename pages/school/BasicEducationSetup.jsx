import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import Input from "../../components/Input";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";

function BasicEducationSetup() {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const params = useParams();
  const schoolId = params.id;

  const academic_cycle_types = [
    {
      value: "term",
      title: "Term",
    },
    {
      value: "semester",
      title: "Semester",
    },
  ];
  const academic_class_names = [
    {
      value: "Classes",
      title: "Classes (e.g Primary 1)",
    },
    {
      value: "Grades",
      title: "Grades (e.g Grade 1)",
    },
    {
      value: "Levels",
      title: "Levels (e.g Level 100)",
    },
  ];

  const session_spans = [
    {
      title: "Cross year (e.g 2024/2025)",
      value: "cross",
    },
    {
      title: "Same year",
      value: "same",
    },
  ];

  const categories = [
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
  ];

  const delivery_modes = [
    {
      value: "onsite",
      title: "Onsite",
    },
    {
      value: "online",
      title: "Online",
    },
    {
      value: "hybrid",
      title: "Hybrid",
    },
  ];

  const curriculums = [
    {
      value: "weec",
      title: "West African Curriculum (WAEC – British-based)",
    },
    {
      value: "kcse",
      title: "East African Curriculum (British/CBC – KCSE, UNEB, etc.)",
    },
    {
      value: "caps",
      title:
        "Southern African Curriculum (CAPS – South Africa, Namibia, Lesotho, Eswatini)",
    },
    {
      value: "bac",
      title:
        "Francophone Curriculum (French Baccalauréat – Senegal, Ivory Coast, etc.)",
    },
    {
      value: "arabic_french",
      title:
        "North African Curriculum (Arabic/French Hybrid – Egypt, Morocco, Tunisia, etc.)",
    },
    {
      value: "lusophone",
      title:
        "Lusophone Curriculum (Portuguese system – Angola, Mozambique, etc.)",
    },
    {
      value: "cambridge",
      title: "Cambridge International",
    },

    {
      value: "american",
      title: "American Curriculum",
    },
    {
      value: "ib",
      title: "International Baccalaureate (IB)",
    },
  ];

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

  const [editSchoolForm, setEditSchoolForm] = useState(null);
  console.log(editSchoolForm)
  useEffect(() => {
    if (schoolProfiles) {
      setSchool((_) => schoolProfiles.find((school) => school.id == schoolId));
    }
  }, [schoolId, schoolProfiles]);

  useEffect(() => {
    if (school) {
      setEditSchoolForm((current) => ({
        mode: school?.mode || "",
        curriculum: school?.curriculum || "",
        school_id: school?.id,
        auto_promote_all: school?.auto_promote_all || true,
        academic_class_name: school.academic_class_name,
        session_span: school?.session_span,
        academic_cycles_per_year: school?.academic_cycles_per_year,
        academic_cycle_type: school?.academic_cycle_type,
        category: school?.category,
        delivery_mode: school?.delivery_mode,
      }));
    }
  }, [school]);

  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { setIsLoading, isLoading } = useLoadingContext();

  // useEffect(() => {
  //   if (editSchoolForm) {
  //     let emptyFields = 0;
  //     Object.entries(editSchoolForm).forEach((entry) => {
  //       const [key, value] = entry;
  //       if (value === "" && key == 'auto_promote_all') {
  //         emptyFields++;
  //       }
  //     });

  //     if (emptyFields) setSubmitBtnStatus(() => true);
  //     else setSubmitBtnStatus(() => false);
  //   }
  // }, [editSchoolForm]);
  const { setSnackBarContext } = useSnackBarContext();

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
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Settings saved",
          }));
          setSchoolProfiles((current) => response.profiles);
          navigate(`/business/school/${school.id}`);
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
      {/* <div className="border-b border-b-gray-200 pb-3 mb-10 w-full">
        <p className="text-lg">Edit School</p>
      </div> */}
      <div className="mt-5">
        <div className="flex items-center flex-col">
          <div
            className="border-gray-300 border p-4 w-full rounded-2xl flex-col flex items-center flex-1"
            style={{
              maxWidth: "550px",
            }}
          >
            <p className="text-center text-2xl font-semibold mt-5">
              School Settings
            </p>
            <p className="text-gray-500">Setup {school?.name}</p>

            <div className="mt-4 p-3 w-full">
              {school != null && editSchoolForm != null ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitEditSchoolForm}
                >
                  <div className="">
                    {/* <div className="mt-4 ">
                      <CustomSelect
                        required
                        label={"Student promotion"}
                        name={"promotion"}
                        id={"promotion"}
                        title={"Select promotion mode"}
                        options={[
                          { value: true, title: "Auto promote all" },
                          { value: false, title: "By grade" },
                        ]}
                        selected={editSchoolForm.auto_promote_all}
                        value={editSchoolForm.auto_promote_all}
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            auto_promote_all: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div> */}
                    <div className="mt-4 ">
                      <CustomSelect
                        required
                        label={"Mode"}
                        name={"mode"}
                        id={"mode"}
                        title={"Select Mode"}
                        options={modes}
                        setOptions={setModes}
                        selected={editSchoolForm.mode}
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
                        creatable ={ true}
                        label={"Preferred curriculum"}
                        name={"curriculum-preferred"}
                        id={"curriculum-preferred"}
                        title={"Select preferred curriculum"}
                        options={curriculums}
                        selected={editSchoolForm.curriculum}
                        value={editSchoolForm.curriculum}
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            curriculum: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>
                    <div className="mt-4 ">
                      <CustomSelect
                        searchable={true}
                        required
                        label={"Category"}
                        name={"category"}
                        id={"category"}
                        title={"Select Category"}
                        options={categories}
                        selected={editSchoolForm?.category}
                        value={editSchoolForm.category}
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            category: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>
                    <div className="mt-4 ">
                      <CustomSelect
                        required
                        label={"Delivery mode"}
                        name={"delivery_mode"}
                        id={"delivery_mode"}
                        title={"Select mode"}
                        options={delivery_modes}
                        selected={editSchoolForm?.delivery_mode}
                        value={editSchoolForm.delivery_mode}
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            delivery_mode: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>
                    <div className="mt-4 ">
                      <CustomSelect
                        required
                        label={"Preferred class name"}
                        name={"academic_class_name"}
                        id={"academic_class_name"}
                        title={"Select class name"}
                        options={academic_class_names}
                        value={editSchoolForm.academic_class_name}
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            academic_class_name: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>
                    <div className="mt-4 ">
                      <CustomSelect
                        required
                        label={"Academic cycle type"}
                        name={"academic_cycle_type"}
                        id={"academic_cycle_type"}
                        selected={editSchoolForm?.academic_cycle_type}
                        title={"Select calendar type"}
                        options={academic_cycle_types}
                        value={editSchoolForm.academic_cycle_type}
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            academic_cycle_type: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>
                    <div className=" mt-4 ">
                      <Input
                        type="number"
                        label={"Academic cycles per year"}
                        value={editSchoolForm.academic_cycles_per_year}
                        className=""
                        name="academic_cycles_per_year"
                        required
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            academic_cycles_per_year: value,
                          }));
                        }}
                      />
                    </div>

                    <div className="mt-4 ">
                      <CustomSelect
                        required
                        label={"Session span"}
                        name={"session_span"}
                        id={"session_span"}
                        selected={editSchoolForm?.session_span}
                        title={"Select session span"}
                        options={session_spans}
                        value={editSchoolForm.session_span}
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            session_span: value,
                          }));
                        }}
                      ></CustomSelect>
                    </div>
                  </div>

                  <p className=" mt-10 text-center">
                    <Button
                      disabled={isLoading}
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

export default BasicEducationSetup;
