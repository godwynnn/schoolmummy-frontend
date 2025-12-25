import { Link } from "react-router-dom";
import { useUserContext } from "../../../contexts/UserContext";
import { ENDPOINT } from "../../../utils/env";

function SchoolCard({ profile }) {
  const {user }= useUserContext()
  return (
    <div className="">
      <Link className="block cursor-pointer bg-white rounded-2xl p-5 border-gray-100 border-1 hover:bg-teal-50 transition relative" 
      to={`/student-area/schools/${profile.school.id}`}>
        <div className=" flex flex-row flex-wrap items-center gap-2">
          <div className="rounded-full w-10 h-10 border-gray-200 border">
            {profile.school.logo ? (
              <img
                className="w-10 h-10 rounded-full "
                src={ENDPOINT + profile.school.logo}
              />
            ) : (
              <span className="text-3xl">{profile.school.name[0]}</span>
            )}
          </div>
          <div className="flex flex-col">
            <p className="font-medium leading-none">
              {profile.school.name}
            </p>
            <p className="text-gray-600 text-xs leading-none">
              {profile.class_profile?.school_class.name}
            </p>
          </div>
        </div>
      
      </Link>
    </div>
  );
}

export default SchoolCard;
