import { Link } from "react-router-dom";
import CustomBadge from "../../../components/CustomBadge";
import { useUserContext } from "../../../contexts/UserContext";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function SchoolCard({ school }) {
  const { user } = useUserContext();
  const campus_admin_profiles = school.campus_admins.filter(
    (sca) => sca.user.id == user.id
  );

  console.log(campus_admin_profiles);
  return (
    <div className="">
      {user.id == school.user.id ||
      school.school_admins.find((sca) => sca.user.id == user.id) ? (
        <Link
          className="block cursor-pointer bg-white rounded-2xl p-5 border-gray-100 border-1 hover:bg-teal-50 transition relative"
          to={`/sms/schools/${school.id}`}
        >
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
              <p className="font-medium leading-none">{school.name}</p>
            </div>
          </div>
          <span className="absolute right-2 top-0">
            <CustomBadge
              text={school.user.id == user?.id ? "Owner" : "Admin"}
            />
          </span>
        </Link>
      ) : (
        campus_admin_profiles.map((cap) => (
          <Link
            className="block cursor-pointer bg-white rounded-2xl p-5 border-gray-100 border-1 hover:bg-teal-50 transition relative"
            to={`/sms/schools/${school.id}/manage/campus/${cap.campus.id}`}
          >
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
                <p className="font-medium leading-none">{school.name}</p>
              </div>
            </div>
            <span className="absolute right-2 top-0">
              <CustomBadge
                text={school.user.id == user?.id ? "Owner" : "Admin"}
              />
            </span>
          </Link>
        ))
      )}
    </div>
  );
}

export default SchoolCard;
