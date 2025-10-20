import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import LinkButton from "../../components/LinkButton";
import UpgradeWrapper from "../../components/UpgradeWrapper";
import { usePlanContext } from "../../contexts/PlanContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import CampusCard from "./components/CampusCard";

export default function Campuses() {
  const { schoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const { plan } = usePlanContext();
  const params = useParams();
  const schoolId = params.sid;
  const navigate = useNavigate();
  useEffect(() => {
    if (schoolProfiles) {
      setSchool(() => schoolProfiles.find((s) => s.id == schoolId) || "");
    }
  }, [schoolProfiles, schoolId]);
  return school != null ? (
    <div className="p-3">
      <div>
        <span className="text-gray-500">Campus Manager</span>
      </div>
      <div className="container pb-3">
        <p className="text-xl font-semibold ">{school?.name}</p>
      </div>

      {school.campuses?.length > 0 ? (
        <>
          <div className="flex flex-col mt-10">
            <div className="flex justify-end">
              <UpgradeWrapper
                defaultPlan={plan}
                used={school.campuses?.length}
                text={"Upgrade now to add more campuses"}
                limits={[
                  { plan: "free", limit: 1 },
                  { plan: "basic", limit: -1 },
                ]}
                element={
                  <Button
                    text={"Add campus"}
                    to={`/schools/add-campus/${school?.id}`}
                  />
                }
              />
            </div>
            <div className="mt-5">
              <div className="grid md:grid-cols-3 gap-5 max-w-7xl mt-5">
                {school.campuses.map((campus) => (
                  <CampusCard campus={campus} />
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
          <div>No campuses added</div>
          <LinkButton
            text={"Add campus"}
            to={`/schools/add-campus/${school.id}`}
            className={"mt-5"}
          />
        </div>
      )}
    </div>
  ) : (
    <CircularLoading />
  );
}
