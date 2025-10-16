import {
  UsersIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

function ClassroomCard({ school, teacherClassProfile, campus }) {
  return (
    <div className="rounded-xl relative
    border-neutral-100 border bg-white ">
      <Link to={`/e-classroom/${school?.id}/${campus?.id}/${teacherClassProfile?.class?.id}`} className="text-black block lg:p-6 p-5 ">
        <div className="flex flex-col gap-1">
          <p className="sm:text-xl text-lg lg:text-xl font-semibold">
            {teacherClassProfile?.class?.section?.name} {teacherClassProfile?.class?.index}
          </p>
          <p className="text-sm font-semibold text-gray-600">
            {classprofile?.name}
          </p>
          <p className="sm:text-xs font-semibold text-gray-600">
            {teacherClassProfile?.campus?.name}
          </p>
          {/* <UsersIcon className="text-green-400" width={20} /> */}
        </div>
        <div className="flex flex-row gap-5 justify-items-center justify-between">
          <p className="text-lg text-gray-800">{teacherClassProfile?.students?.length}</p>
          <UsersIcon className="text-green-400" width={20} />
        </div>
      </Link>
    </div>
  );
}

export default ClassroomCard;
