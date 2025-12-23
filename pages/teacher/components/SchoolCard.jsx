import { Link } from "react-router-dom";
import { useUserContext } from "../../../contexts/UserContext";
import { ENDPOINT } from "../../../utils/env";

function SchoolCard({ classProfile }) {
  const {user }= useUserContext()
  return (
    <div className="">
      <Link className="block cursor-pointer bg-white rounded-2xl p-5 border-gray-100 border-1 hover:bg-teal-50 transition relative" 
      to={`/teacher-workspace/school/${classProfile.school.id}/class/${classProfile.school_class.id}`}>
        <div className=" flex flex-row flex-wrap items-center gap-2">
          <div className="rounded-full w-10 h-10 border-gray-200 border">
            {classProfile.school.logo ? (
              <img
                className="w-10 h-10 rounded-full "
                src={ENDPOINT + classProfile.school.logo}
              />
            ) : (
              <span className="text-3xl">{classProfile.school.name[0]}</span>
            )}
          </div>
          <div className="flex flex-col">
            <p className="font-medium leading-none">
              {classProfile.school.name}
            </p>
            <p className="text-xs leading-none">
              {classProfile?.campus?.name}
            </p>
            <p className="text-gray-600 text-xs leading-none">
              {classProfile?.school_class.name}
            </p>
          </div>
        </div>
      
      </Link>
    </div>
  );
}

export default SchoolCard;
