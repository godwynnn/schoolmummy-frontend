import React from "react";
import { useUserContext } from "../../contexts/UserContext";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import Link from "../../components/LinkButton";
import { MapPinIcon } from "@heroicons/react/24/outline";
import { PlusCircleIcon } from "@heroicons/react/20/solid";
import SchoolCard from "../../components/admin/SchoolCard";

function Schools() {
  const { user } = useUserContext();
  const { schools } = useSchoolsContext();
  return (
    <div className="flex flex-col">
      <div className="container border-b border-b-gray-200 pb-3 flex flex-wrap items-center justify-between">
        <div className="pb-3 ">
          <span className="text-lg rounded-full p-1 text-xs bg-gray-200 px-3 font-semibold">
            /My Schools
          </span>
        </div>
      </div>

      <div className="w-max mt-10">
        <Link
          to={"/admin/add-school"}
          text={"Add School"}
          icon={<PlusCircleIcon width={22} />}
        />
      </div>
      <div className="mt-10 w-full">
        {schools?.length > 0 ? (
          <div className="w-full flex flex-wrap gap-5">
            {schools.map((school, index) => (
              <SchoolCard school={school} />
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
