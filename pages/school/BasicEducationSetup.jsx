import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CustomSelect from "../../components/CustomSelect";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { PUT } from "../../utils/request";
import toastMessage from "../../utils/toast";

function BasicEducationSetup() {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const params = useParams();
  const schoolId = params.id;

  const [curriculums, setCurriculums] = useState([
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

  const [editSchoolForm, setEditSchoolForm] = useState({
    curriculum: "",
    auto_promote_all:'',
    mode: "",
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
    if (school) {
      setEditSchoolForm((current) => ({
        mode: school?.mode,
        curriculum: school?.curriculum,
        school_id: school?.id,
        auto_promote_all:school.auto_promote_all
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
  const { setSnackBarContext } = useSnackBarContext();

  const submitEditSchoolForm = async (e) => {
    setIsLoading(() => true);

    e.preventDefault();

    PUT({
      url: "/academy/schools/",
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
            <p className="text-gray-500">Setup {school.name}</p>

            <div className="mt-4 p-3 w-full">
              {school != null ? (
                <form
                  method="post"
                  id="application-form"
                  encType="multipart/form-data"
                  className="register"
                  onSubmit={submitEditSchoolForm}
                >
                  <div className="">
                    <div className="mt-4 ">
                      <CustomSelect
                        required
                        label={"Student promotion"}
                        name={"promotion"}
                        id={"promotion"}
                        title={"Select promotion mode"}
                        options={[{value:'1',title:'Auto promote all'},{value:'0',title:'By grade'}]}
                        selected={school.auto_promote_all ?{value:'1',title:'Auto promote all'}:{value:'0',title:'By grade'} }
                        value={editSchoolForm.auto_promote_all}
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            auto_promote_all: value,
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
                        selected={modes.find((mode)=>mode.value == school.mode) || ''}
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
                        label={"Preferred curriculum"}
                        name={"curriculum-preferred"}
                        id={"curriculum-preferred"}
                        title={"Select preferred curriculum"}
                        options={curriculums}
                        selected={curriculums.find((curriculum)=>curriculum.value == school.curriculum) || ''}
                        value={editSchoolForm.curriculum}
                        onChange={(value) => {
                          setEditSchoolForm((current) => ({
                            ...current,
                            curriculum: value,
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

export default BasicEducationSetup;
