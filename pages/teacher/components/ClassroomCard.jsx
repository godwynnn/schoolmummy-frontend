import {
  UsersIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

function ClassroomCard({ school, classProfile, campus }) {
  return (
    <div className="rounded-xl relative
    border-neutral-100 border bg-white ">
      <Link to={`/sms/teacher/e-classroom/${school?.id}/${campus?.id}/${classProfile?.class?.id}`} className="text-black block lg:p-6 p-5 ">
        <div className="flex flex-col gap-1">
          <p className="sm:text-xl text-lg lg:text-xl font-semibold">
            {classProfile?.class?.section?.name} {classProfile?.class?.index}
          </p>
          <p className="text-sm font-semibold text-gray-600">
            {classProfile?.school?.name}
          </p>
          <p className="sm:text-xs font-semibold text-gray-600">
            {classProfile?.campus?.name}
          </p>
          {/* <UsersIcon className="text-green-400" width={20} /> */}
        </div>
        <div className="flex flex-row gap-5 justify-items-center justify-between">
          <p className="text-lg text-gray-800">{classProfile?.students?.length}</p>
          <UsersIcon className="text-green-400" width={20} />
        </div>
      </Link>
    </div>
  );
}

export default ClassroomCard;
