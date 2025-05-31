import React from "react";
import { useUserContext } from "../../contexts/UserContext";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import Link from "../../components/LinkButton";
import { MapPinIcon } from "@heroicons/react/24/outline";
import { PlusCircleIcon } from "@heroicons/react/20/solid";
import SchoolCard from "../../components/admin/SchoolCard";
import UpgradeWrapper from "../../components/UpgradeWrapper";

function Schools() {
  const { user } = useUserContext();
  const { schools } = useSchoolsContext();
  return (
    <div className="flex flex-col">
      <div className="">
        <span className="text-2xl font-semibold">My Schools</span>
      </div>

      <div className="w-max mt-10">
        <UpgradeWrapper
          used = {schools?.length}
          text={'Upgrade now to add more schools'}
          limits={[{plan:'free',limit:1},{plan:'basic',limit:1}]}
          element={
            <Link
              to={"/admin/add-school"}
              text={"Add School"}
              icon={<PlusCircleIcon width={22} />}
            />
          }
        />
      </div>
      <div className="mt-10 w-full">
        {schools?.length > 0 ? (
          <div className="w-full flex flex-wrap gap-5">
            {schools.map((school, index) => (
              <SchoolCard school={school} key={school.id} />
            ))}
          </div>
        ) : (
          <div className="mt-5 p-10 rounded-2xl border text-center w-fit">
            <p>
              Hi <b>{user.first_name}</b>, you have not added any school yet.
              Click on the button below to add.
            </p>

            <p className="mt-10">
              <Link
                to={"/admin/add-school"}
                text={"Add School"}
                icon={<PlusCircleIcon width={22} />}
              />
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Schools;
