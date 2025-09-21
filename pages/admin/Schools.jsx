import { useUserContext } from "../../contexts/UserContext";
import { useSchoolProfilesContext } from "../../contexts/admin/SchoolProfilesContext";
import Link from "../../components/LinkButton";
import { PlusCircleIcon } from "@heroicons/react/20/solid";
import SchoolCard from "../../components/admin/SchoolCard";
import UpgradeWrapper from "../../components/UpgradeWrapper";
import { usePlanContext } from "../../contexts/PlanContext";
import CircularLoading from "../../components/CircularLoading";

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
                    <Link to={"/schools/add-school"} text={"Add School"} />
                  }
                />
              </div>

            <div className="grid sm:grid-cols-2 gap-10 max-w-7xl mx-auto mt-10">
                {schoolProfiles.map((school, index) => (
                  <SchoolCard school={school?.school} key={school?.id} user={user} />
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-5 p-10 rounded-2xl border text-center w-fit">
              <p>
                Hi <b>{user.first_name}</b>, you have not added any school yet.
                Click on the button below to add.
              </p>

              <p className="mt-10">
                <Link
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
