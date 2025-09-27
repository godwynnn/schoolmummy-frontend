import React from "react";
import Button from "../Button";
import LinkButton from "../LinkButton";
import { ENDPOINT } from "../../utils/env";
import { Link } from "react-router-dom";
import { Switch } from "@mui/material";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { PUT } from "../../utils/request";
import { useLoadingContext } from "../../contexts/LoadingContext";
import toastMessage from "../../utils/toast";
import FeatureUpgradeWrapper from "../FeatureUpgradeWrapper";

function SchoolSettings({ school }) {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const { setIsLoading } = useLoadingContext();

  const toggleReportPinRequired = () => {
    setIsLoading(() => true);
    PUT({
      url: "/academy/schools",
      body: {
        require_report_pin: !school.require_report_pin,
        school_id: school.id,
      },
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          // toastMessage("success", "School edited successfully");
          setSchoolProfiles((current) => response.profiles);
          // navigate(`/school/${school.id}`);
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
      <div className="border-gray-100  border rounded-3xl p-5 flex flex-col gap-3 capitalize">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
          <p className="font-semibold text-sm bg-blue-50 p-1 px-2 rounded-lg">
            Profile
          </p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Name:</p> <p>{school?.name}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Motto:</p> <p>{school?.motto}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Location:</p> <p>{school?.location}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Gender Accepted:</p> <p>{school?.gender}</p>
        </div>
        <div className="flex flex-wrap gap-5 ">
          <p className="font-semibold ">Mode:</p> <p>{school?.mode}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Sections:</p>{" "}
          <p>{school?.sections.map((section) => section.name).join(", ")}</p>
        </div>
        <div>
          <p className="font-semibold ">Logo:</p>{" "}
          <p className="flex flex-wrap gap-5 mt-5">
            {" "}
            {school.logo ? (
              <>
                <p className="flex gap-5 items-center">
                  <img
                    className="w-12 h-12 rounded-full "
                    src={ENDPOINT + school.logo}
                  />
                  <Link
                    to={`/schools/change-logo/${school.id}`}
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
                    to={`/school/change-logo/${school.id}`}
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

        <LinkButton
          to={`/schools/edit/${school.id}`}
          text={"Edit Profile"}
        />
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
                    checked={school.require_report_pin}
                    onChange={toggleReportPinRequired}
                    defaultChecked={school.require_report_pin}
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

export default SchoolSettings;
