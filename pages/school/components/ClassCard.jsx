import { Link } from "react-router-dom";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function ClassCard({ schoolProfile, cls, campusProfile, campus, school }) {
  return (
    <div
      className="rounded-xl relative hover:bg-gray-50
    border-neutral-200 border bg-white "
    >
      <Link
        to={`/schools/class/${school.id}/${campus?.id}/${cls?.id}`}
        className="text-black block lg:p-3 p-3 px-4 "
      >
        <p className="font-semibold text-gray-800 text-center">{cls?.name}</p>
        {/* <UsersIcon className="text-green-400" width={20} /> */}
      </Link>
    </div>
  );
}

export default ClassCard;
