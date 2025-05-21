import React from "react";
import { useUserContext } from "../../contexts/UserContext";
import Link from "../../components/LinkButton";
import { MapPinIcon } from "@heroicons/react/24/outline";
import { PlusCircleIcon } from "@heroicons/react/20/solid";
import SchoolCard from "../../components/teacher/SchoolCard";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";

function Schools() {
  const { user } = useUserContext();
  const { teacherProfiles } = useTeacherProfilesContext();

  document.title = 'Schools - SchoolMummy'
  return (
    <div className="">
      <div className="container pb-3 ">
        <span className="text-xl font-semibold">
          Schools
        </span>
      </div>
<div className="mt-10">

      <Link
        to={"/teacher/join-school"}
        text={"Join School"}
        icon={<PlusCircleIcon width={22} />}
      />

      <div className="mt-10 w-full">
        { teacherProfiles && teacherProfiles?.school_profiles.length > 0 ? (
          <div className="w-full flex flex-row flex-1 flex-wrap gap-2 justify-between">
            {teacherProfiles?.school_profiles.map((profile, index) => (
              <SchoolCard school={profile.school} />
            ))}
          </div>
        ) : (
          <div className="mt-5 p-10 rounded-2xl border text-center ">
            <p>
              Hi <b>{user.first_name}</b>, <br /> you have not joined any school
              yet. <br />
              Click on the button below to add.
            </p>

            <Link
              text={"Join School"}
              to="/teacher/join-school"
              className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-3 px-10 shadow-lg mt-10"
            ></Link>
          </div>
        )}
      </div>
</div>
    </div>
  );
}

export default Schools;
