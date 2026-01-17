import { useState } from "react";
import toast from "react-hot-toast";
import CircularLoading from "../../components/CircularLoading";
import PageUpgradeWrapper from "../../components/PageUpgradeWrapper";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useModalContext } from "../../contexts/ModalContext";
import { usePlanContext } from "../../contexts/PlanContext";
import { POST } from "../../utils/request";
import AddEditCampusForm from "./components/AddEditCampusForm";

function AddCampus({ school, getSchool }) {
  const [addCampusForm, setAddCampusForm] = useState({
    name: "",
    school: school.id,
    school_country: true,
    country: "same",
  });

  const { setModalStatus } = useModalContext();

  const { isLoading, setIsLoading } = useLoadingContext();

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
          toast.success("Campus added");
          getSchool();
          setModalStatus(false);
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      })
      .catch((res) => {
        toast.error(res.error);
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
                  <AddEditCampusForm
                    campusForm={addCampusForm}
                    setCampusForm={setAddCampusForm}
                    onSubmit={submitaddCampusForm}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      }
      text={"Upgrade now to add more campuses"}
      plan={plan}
      limits={[
        { plan: "free", limit: 1 },
        { plan: "studentlite", limit: 1 },
        { plan: "family", limit: 1 },
        { plan: "businessgo", limit: 1 },
        { plan: "businessplus", limit: 3 },
        { plan: "premium", limit: 10 },
      ]}
      used={school.campuses.length}
    />
  ) : (
    <CircularLoading />
  );
}

export default AddCampus;
