import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import PageUpgradeWrapper from "../../components/PageUpgradeWrapper";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { usePlanContext } from "../../contexts/PlanContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import AddEditCampusForm from "./components/AddEditCampusForm";

function AddCampus() {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(false);
  const params = useParams();
  const schoolId = params.id;

  const [addCampusForm, setAddCampusForm] = useState({
    name: "",
    school: schoolId,
    school_country: true,
    country: "same",
  });
  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        (_) =>
          schoolProfiles.find((school) => school?.school?.id == schoolId)
            ?.school
      );
    }
  }, [schoolProfiles]);
  const navigate = useNavigate();

  const [submitBtnDisabled, setSubmitBtnStatus] = useState(true);
  const { isLoading, setIsLoading } = useLoadingContext();


  const { setSnackBarContext } = useSnackBarContext();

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
          setSnackBarContext(() => ({
            isOpen: true,
            message: "Campus added",
          }));
          setSchoolProfiles((current) => response.profiles);

          navigate(`/schools/campus/${schoolId}/${response.campus.id}`);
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
  return school ? (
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
                  <p className="mt-1 text-center text-gray-600 text-sm">
                    Add a campus to {school.name}.
                  </p>
                </div>

                <div className="mt-4 p-3">
                  <AddEditCampusForm campusForm={addCampusForm} setCampusForm={setAddCampusForm} onSubmit={submitaddCampusForm} />
                </div>
              </div>
            </div>
          </div>
        </section>
      }
      plan={plan}
      text={"Upgrade now to add more campuses"}
      plans={[
        { name: "free", limit: 1 },
        { name: "basic", limit: -1 },
        { name: "premium", limit: -1 },
      ]}
      used={school.campuses.length}
    />
  ) : (
    <CircularLoading />
  );
}

export default AddCampus;
