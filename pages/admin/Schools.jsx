import { useUserContext } from "../../contexts/UserContext";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import Link from "../../components/LinkButton";
import { PlusCircleIcon } from "@heroicons/react/20/solid";
import SchoolCard from "../../components/admin/SchoolCard";
import UpgradeWrapper from "../../components/UpgradeWrapper";
import { usePlanContext } from "../../contexts/PlanContext";
import CircularLoading from "../../components/CircularLoading";

function Schools() {
  const { user } = useUserContext();
  const { schools } = useSchoolsContext();
  const { plan } = usePlanContext();

  document.title = "Schools - SchoolMummy";
  return (
    <div className="md:p-5 p-3">
      <div className="mt-10 w-full">

        {schools != null ? schools?.length > 0 ? (
          <div>
            <div className="w-max">
              <UpgradeWrapper
              defaultPlan={plan}
                used={schools?.length}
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

            <div className="w-full flex flex-wrap gap-5 mt-5">
              {schools.map((school, index) => (
                <SchoolCard school={school} key={school.id} user={user} />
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
      :
      <CircularLoading />}
      </div>
    </div>
  );
}

export default Schools;
