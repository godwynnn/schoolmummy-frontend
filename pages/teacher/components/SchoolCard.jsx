import { Link } from "react-router-dom";
import { ENDPOINT } from "../../../utils/env";

function SchoolCard({ school }) {
  return (
    <div className="">
      <Link
        className="block cursor-pointer bg-white rounded-2xl p-5 border-gray-100 border-1 hover:bg-teal-50 transition relative"
        to={`/teacherworkspace/schools/${school.id}`}
      >
        <div className=" flex flex-row flex-wrap items-center gap-2">
          <div className="rounded-full w-10 h-10 border-gray-200 border">
            {school.branding?.logo?.file ? (
              <img
                className="w-10 h-10 rounded-full "
                src={ENDPOINT + school.branding?.logo?.file}
              />
            ) : (
              <span className="text-3xl">{school.name[0]}</span>
            )}
          </div>
          <div className="flex flex-col">
            <p className="font-medium text-lg">{school.name}</p>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default SchoolCard;
