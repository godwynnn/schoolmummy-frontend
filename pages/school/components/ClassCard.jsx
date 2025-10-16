import { Link } from "react-router-dom";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function ClassCard({ schoolProfile, cls, teacherCampusProfile, campus, school }) {
  return (
    <div className="cursor-pointer bg-white rounded-2xl p-5 border-gray-100 border-1 hover:bg-teal-50 transition">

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
