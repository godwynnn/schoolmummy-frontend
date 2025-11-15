import { Delete } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import InfoCard from "../../components/InfoCard";
import { useConfirmContext } from "../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import { ENDPOINT } from "../../utils/env";
import { PUT } from "../../utils/request";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";

export default function SchoolProfile() {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const { setIsLoading, isLoading } = useLoadingContext();
  const [school, setSchool] = useState(null);
  const params = useParams();
  const schoolId = params.id;
  const { setConfirmStatus } = useConfirmContext();
  const navigate = useNavigate()
  const removeSchool = () => {
    submitRequest({
      url: "/academy/schools",
      data: {
        school_id: school.id,
      },
      method: "DELETE",
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
       toast.success("School removed");
          navigate(`/schools`);
          setSchoolProfiles(response.profiles);
        } else if (response["status"] == "error") {
          toast.error(response["error"]);
        }
      },
      onError: (response) => {
        toast.error(response.error);
      },
    });
  };
  useEffect(() => {
    if (schoolProfiles) {
      setSchool(() => schoolProfiles.find((s) => s?.id == schoolId) || "");
    }
  }, [schoolProfiles, schoolId]);

  const toggleReportPinRequired = () => {
    setIsLoading(() => true);
    PUT({
      url: "/academy/schools",
      body: {
        require_report_pin: !school?.require_report_pin,
        school_id: school?.id,
      },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          // toastMessage("success", "School edited successfully");
          setSchoolProfiles((current) => response.profiles);
          // navigate(`/business/school//${school?.id}`);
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
    <section className="md:p-3 p-2">
      <div className="p-2">
        <div>
          <span className="text-gray-500">School Profile</span>
        </div>
        <div className="container pb-3">
          <p className="text-xl font-semibold ">{school?.name}</p>
        </div>
      </div>
      <div className="border-gray-100  border rounded-3xl p-5 flex flex-col gap-3 capitalize text-sm">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
          <p className="font-semibold text-sm text-gray-600">Profile</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Name:</p> <p>{school?.name}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Motto:</p> <p>{school?.motto}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Country:</p> <p>{school?.country}</p>
        </div>
        {/* <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Gender Accepted:</p> <p>{school?.gender}</p>
        </div> */}
        <div className="flex flex-wrap gap-5 ">
          <p className="font-semibold ">Session span:</p>{" "}
          <p>{school?.session_span} year</p>
        </div>
        <div className="flex flex-wrap gap-5 ">
          <p className="font-semibold ">Academic cycles per year:</p>{" "}
          <p>{school?.academic_cycles_per_year}</p>
        </div>
        <div className="flex flex-wrap gap-5 ">
          <p className="font-semibold ">Preferred class name:</p>{" "}
          <p>{school?.academic_class_name}</p>
        </div>
        <div className="flex flex-wrap gap-5 ">
          <p className="font-semibold ">Academic cycle type:</p>{" "}
          <p>{school?.academic_cycle_type}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Delivery Mode:</p>{" "}
          <p>{school?.delivery_mode}</p>
        </div>
        <div>
          <p className="font-semibold ">Logo:</p>{" "}
          <p className="flex flex-wrap gap-5 mt-5">
            {" "}
            {school?.logo ? (
              <>
                <p className="flex gap-5 items-center">
                  <img
                    className="w-12 h-12 rounded-full "
                    src={ENDPOINT + school?.logo}
                  />
                  <Link
                    to={`/business/school/change-logo/${school?.id}`}
                    className={
                      "bg-transparent border border-blue-600 rounded-lg text-sm  p-2 text-blue-600 hover:bg-blue-50"
                    }
                  >
                    Change Logo
                  </Link>
                </p>
              </>
            ) : (
              <Link
                to={`/business/school/change-logo/${school?.id}`}
                className={
                  "bg-transparent border border-blue-600 rounded-lg text-sm  p-2 text-blue-600 hover:bg-blue-50"
                }
              >
                Upload Logo
              </Link>
            )}
          </p>
        </div>
        <div>
          <Button to={`/business/school/edit/${school?.id}`} text={"Edit Profile"} />
        </div>
      </div>

      <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 mt-5 bg-gray-50">

          <div className="flex flex-wrap gap-5">
            <span className="font-semibold text-red-600">
              {" "}
              Remove <span className="text-gray-700"> {school?.name}</span>
            </span>
          </div>
          <InfoCard
            message={
              "Removing this school will remove all students' and teachers' profiles and other records that might be important"
            }
            status={"warning"}
          />
          <div className="flex flex-wrap mt-5">
            <Button
              onClick={() =>
                setConfirmStatus(() => ({
                  onAccept: removeSchool,
                  isOpen: true,
                  title: "Are you sure you want to remove this school?",
                  message: (
                    <p>
                      This school <strong>{school.name}</strong> will be
                      removed. Teachers' and students' profiles will also be
                      deleted. This action cannot be undone
                    </p>
                  ),
                  status: "danger",
                }))
              }
              color="red"
              icon={<Delete />}
              text={"Remove School"}
            ></Button>
          </div>
      
      </div>
      {/* <div className="border-gray-100  border rounded-3xl p-5 flex flex-col gap-3 mt-5">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
          <p className="font-semibold text-sm bg-blue-50 p-1 px-2 rounded-lg">
            Enable Features
          </p>
        </div>
        <div className="w-full">
          <FeatureUpgradeWrapper
            limits={[
              { plan: "free", is_enabled: false },
              { plan: "basic", is_enabled: true },
            ]}
            element={
              <div className="flex gap-5 justify-between items-center bg-gray-50 p-5 py-2 rounded-xl">
                <div>
                  <p className="font-semibold">Require Report PIn</p>
                  <p className="text-xs">
                    Turn on to prompt students to enter Report PIN before
                    viewing or downloading their Reports
                  </p>
                </div>
                <p>
                  {" "}
                  <Switch
                    checked={school?.require_report_pin}
                    onChange={toggleReportPinRequired}
                    defaultChecked={school?.require_report_pin}
                  />
                </p>
              </div>
            }
          />
        </div>
      </div> */}
    </section>
  );
}
