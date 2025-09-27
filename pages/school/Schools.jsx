import { PlusCircleIcon } from "@heroicons/react/20/solid";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import SchoolCard from "../../components/school/SchoolCard";
import UpgradeWrapper from "../../components/UpgradeWrapper";
import { usePlanContext } from "../../contexts/PlanContext";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { useUserContext } from "../../contexts/UserContext";

function Schools() {
  const { user } = useUserContext();
  const { schoolProfiles } = useSchoolProfilesContext();
  const { plan } = usePlanContext();

  document.title = "Schools - SchoolMummy";
  return (
    <div className="md:p-5 p-3">
      <div className="mt-10 w-full">
        {schoolProfiles != null ? (
          schoolProfiles?.length > 0 ? (
            <div>
              <div className="w-max">
                <UpgradeWrapper
                  defaultPlan={plan}
                  used={schoolProfiles?.length}
                  text={"Upgrade now to add more schools"}
                  limits={[
                    { plan: "free", limit: 1 },
                    { plan: "basic", limit: 1 },
                  ]}
                  element={
                    <Button to={"/schools/add-school"} text={"Add School"} />
                  }
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-10 max-w-7xl mx-auto mt-10">
                {schoolProfiles.map((school, index) => (
                  <SchoolCard
                    school={school?.school}
                    key={school?.id}
                    user={user}
                  />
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
                  to={"/schools/add-school"}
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
