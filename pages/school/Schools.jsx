import { PlusCircleIcon } from "@heroicons/react/20/solid";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import UpgradeWrapper from "../../components/UpgradeWrapper";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import { usePlanContext } from "../../contexts/PlanContext";
import { useUserContext } from "../../contexts/UserContext";
import SchoolCard from "./components/SchoolCard";

function Schools() {
  const { user } = useUserContext();
  const { schoolProfiles } = useSchoolProfilesContext();
  const { plan } = usePlanContext();

  document.title = "Schools - SchoolMummy";
  return (
    <div className="md:p-5 p-3">
      <div>
        <span className="text-gray-600">Schools</span>
      </div>
      <div className="mt-10 w-full">
        {schoolProfiles != null ? (
          schoolProfiles?.length > 0 ? (
            <div>
              <div className="flex">
                <UpgradeWrapper
                  defaultPlan={plan}
                  used={
                    schoolProfiles.filter((school) => school.user.id == user.id)
                      ?.length
                  }
                  text={"Upgrade now to add more schools"}
                  limits={[
                    { plan: "free", limit: 1 },
                    { plan: "basic", limit: 1 },
                  ]}
                  element={
                    <Button to={"/business/school/add-school"} text={"Add School"} />
                  }
                />
              </div>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 max-w-7xl mt-10">
                {schoolProfiles.map((school, index) => (
                  <SchoolCard school={school} key={school?.id} user={user} />
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-5 p-10 rounded-2xl border border-neutral-200 text-center">
              <p>
                Hi <b>{user.first_name}</b>, you have not added any school yet.
                Click on the button below to add.
              </p>

              <p className="mt-10">
                <Button
                  to={"/business/school/add-school"}
                  text={"Add School"}
                  icon={<PlusCircleIcon width={22} />}
                />
              </p>
            </div>
          )
        ) : (
          <CircularLoading />
        )}
      </div>
    </div>
  );
}

export default Schools;
