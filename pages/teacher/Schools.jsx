import React from "react";
import { useUserContext } from "../../contexts/UserContext";
import Link from "../../components/LinkButton";
import { MapPinIcon } from "@heroicons/react/24/outline";
import { PlusCircleIcon } from "@heroicons/react/20/solid";
import SchoolCard from "../../components/teacher/SchoolCard";
import { useSchoolProfilesContext } from "../../contexts/teacher/SchoolProfilesContext";

function Schools() {
  const { user } = useUserContext();
  const { schoolProfiles } = useSchoolProfilesContext();
  return (
    <div className="flex flex-col items-center">
      <div className="container border-b border-b-gray-200 pb-3 flex flex-wrap items-center justify-between">
        <p className="text-lg">My Schools</p>
        <div className="w-max">
          <Link
            to={"/teacher/join-school"}
            text={"Join School"}
            icon={<PlusCircleIcon width={22} />}
          />
        </div>
      </div>
      <div className="mt-10 w-full">
        {schoolProfiles?.school_profiles.length > 0 ? (
          <div className="w-full flex flex-row flex-1 flex-wrap gap-2 justify-between">
            {schoolProfiles.school_profiles.map((profile, index) => (
              <SchoolCard school={profile.school} />
            ))}
          </div>
        ) : (
          <div className="mt-5 p-10 rounded-2xl border text-center ">
            <p>
              Hi <b>{user.first_name}</b>, <br /> you have not added any school yet. <br />
              Click on the button below to add.
            </p>

         
              <Link
              text={'Add School'}
                to="/teacher/add-school"
                className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-3 px-10 shadow-lg mt-10"
              >
               
              </Link>
            
          </div>
        )}
      </div>
    </div>
  );
}

export default Schools;
