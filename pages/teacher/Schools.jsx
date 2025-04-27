import React from "react";
import { UseUserContext } from "../../contexts/UserContext";
import { UseSchoolsContext } from "../../contexts/admin/SchoolsContext";
import Link from "../../components/LinkButton";
import { MapPinIcon } from "@heroicons/react/24/outline";
import { PlusCircleIcon } from "@heroicons/react/20/solid";
import SchoolCard from "../../components/admin/SchoolCard";


function Schools() {
  const { user } = UseUserContext();
  const { schools } = UseSchoolsContext();
  return (
    <div className="flex flex-col items-center">
      <div className="container border-b border-b-gray-200 pb-3 flex flex-wrap items-center justify-between">
        <p className="text-lg">My Schools</p>
        <div className="w-max">

        <Link to={'/admin/add-school'} text={'Add School'} icon={<PlusCircleIcon width={22} />} />
        </div>
      </div>
      <div className="mt-10">

      {schools?.length > 0 ? (
        <div className="w-full flex flex-wrap gap-2 justify-between">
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
              to="/admin/add-school"
              className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-3 px-10 shadow-lg"
            >
              Add School
            </Link>
          </p>
        </div>
      )}
      </div>
    </div>
  );
}

export default Schools;
