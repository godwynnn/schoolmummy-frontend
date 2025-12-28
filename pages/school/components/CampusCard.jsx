import { Link } from "react-router-dom";
import CustomBadge from "../../../components/CustomBadge";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function CampusCard({ campus, is_admin, school }) {
  return (
      <Link
        className="block cursor-pointer bg-white rounded-2xl p-5 border-gray-100 border-1 hover:bg-teal-50 transition relative"
        to={`/business/schools/${school.id}/manage/campus/${campus?.id}`}
      >
        <p className="font-display font-medium text-gray-900">
          {campus.name} 
        </p>
        <div className="">
          <p className="text-gray-700 text-xs">{school?.name}</p>
        </div>
        <span className="absolute top-0 right-2">
          {is_admin && <CustomBadge text={"Admin"} />}
        </span>
      </Link>
  );
}

export default CampusCard;
