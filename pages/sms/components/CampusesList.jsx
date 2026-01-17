import Button from "../../../components/Button";
import UpgradeWrapper from "../../../components/UpgradeWrapper";
import { usePlanContext } from "../../../contexts/PlanContext";
import CampusCard from "./CampusCard";

function Campuses({ school }) {
  const {plan} = usePlanContext()
  return school.campuses?.length > 0 ? (
    <>
      <div className="flex flex-col">
        <div className="md:w-md">
          <UpgradeWrapper
          defaultPlan={plan}
            used={school.campuses?.length}
            text={"Upgrade now to add more campuses"}
            limits={[
              { plan: "free", limit: 1 },
              { plan: "family", limit: 1 },
              { plan: "businessgo", limit: 1 },
              { plan: "businessplus", limit: 3},
              { plan: "premium", limit: 10},
            ]}
            element={
              <Button
                text={"Add campus"}
                to={`/sms/schools/add-campus/${school?.id}`}
              />
            }
          />
        </div>
        <div className="mt-5">
          <div className="w-full flex flex-wrap gap-2 justify-between">
            {school.campuses.map((campus) => (
              <CampusCard campus={campus} />
            ))}
          </div>
        </div>
      </div>
    </>
  ) : (
    <>
      <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
        <div>No campus added</div>
        <Button
          text={"Add campus"}
          to={`/sms/schools/add-campus/${school.id}`}
          className={"mt-5"}
        />
      </div>
    </>
  );
}

export default Campuses;
