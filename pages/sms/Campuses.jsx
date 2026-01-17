import { useOutletContext } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import UpgradeWrapper from "../../components/UpgradeWrapper";
import { useModalContext } from "../../contexts/ModalContext";
import { usePlanContext } from "../../contexts/PlanContext";
import AddCampus from "./AddCampus";
import CampusCard from "./components/CampusCard";

export default function Campuses() {
  const { school, getSchool } = useOutletContext();
  const { setModalStatus } = useModalContext();
  const { plan } = usePlanContext();

  return school != null ? (
    <div className="">
      <div>
        <span className="font-semibold text-xl">Campus Manager</span>
      </div>
      {school.campuses?.length > 0 ? (
        <>
          <div className="flex flex-col mt-10">
            <div className="">
              <UpgradeWrapper
                defaultPlan={plan}
                used={school.campuses?.length}
                text={"Upgrade now to add more campuses"}
                limits={[
                  { plan: "free", limit: 1 },
                  { plan: "studentlite", limit: 1 },
                  { plan: "family", limit: 1 },
                  { plan: "businessgo", limit: 1 },
                  { plan: "businessplus", limit: 3 },
                  { plan: "premium", limit: 10 },
                ]}
                element={
                  <Button
                    text={"Add campus"}
                    onClick={() =>
                      setModalStatus(() => ({
                        isOpen: true,
                        content: (
                          <AddCampus school={school} getSchool={getSchool} />
                        ),
                        title: `Add Campus`,
                      }))
                    }
                  />
                }
              />
            </div>
            <div className="mt-5">
              <div className="grid md:grid-cols-3 gap-5 max-w-7xl mt-5">
                {school.campuses.map((campus) => (
                  <CampusCard campus={campus} school={school} />
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
          <div>No campuses added</div>
          <Button
            text={"Add campus"}
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: <AddCampus school={school} getSchool={getSchool} />,
                title: `Add Campus`,
              }))
            }
            className={"mt-5"}
          />
        </div>
      )}
    </div>
  ) : (
    <CircularLoading />
  );
}
