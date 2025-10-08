import { Link } from "react-router-dom";
import CustomBadge from "../../../components/CustomBadge";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function SchoolCard({ school, user }) {
  return (
    <div className="cursor-pointer bg-white rounded-2xl p-5 border-gray-100 border-1 hover:bg-teal-50 transition">
      <Link className="block" to={`/schools/${school.id}`}>
        <div className=" flex flex-row flex-wrap items-center gap-2">
          <div className="rounded-full w-10 h-10 border-gray-200 border">
            {school.logo ? (
              <img
                className="w-10 h-10 rounded-full "
                src={ENDPOINT + school.logo}
              />
            ) : (
              <span className="text-3xl">{school.name[0]}</span>
            )}
          </div>
          <div className="flex flex-col">
            <p className="text-gray-700 font-semibold leading-none">
              {school.name}{" "}
              {
                <CustomBadge
                  text={school.user.id == user.id ? "Owner" : "Member"}
                />
              }
            </p>

            {/* <div className="text-gray-400 flex flex-row gap-2">
              <div className="flex flex-row gap-1 items-center">
                <PeopleOutline fontSize={"small"} color="black" />
                <div className="capitalize  text-xs">{school.gender}</div>
              </div>

              <div className="flex flex-row gap-1 items-center">
                <BusinessOutlined fontSize={"small"} color="black" />
                <div className="capitalize  text-xs">{school.mode}</div>
              </div>
            </div> */}
          </div>
        </div>
      </Link>
    </div>
  );
}

export default SchoolCard;
