import { Link } from "react-router-dom";
import CustomBadge from "../../../components/CustomBadge";
import { useUserContext } from "../../../contexts/UserContext";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function ClassCard({
  school,
  cls,
  teacherCampusProfile,
  classProfile,
  campus,
  schoolProfile,
  isEClass,
}) {
  const { user } = useUserContext();

  return (
    <div className="rounded-xl relative border-gray-200 hover:bg-teal-50 border ">
      {isEClass ? (
        <Link
          to={`/teacher-workspace/classrooms/${cls?.id}`}
          className="text-black block lg:p-6 p-5 "
        >
          <div className="flex flex-col gap-1">
            <p className="sm:text-xl text-lg lg:text-xl flex items-center gap-2 flex-wrap">
              {cls?.name}{" "}
              {user.id == cls.user.id && <CustomBadge text={"Admin"} />}
            </p>

            {/* <UsersIcon className="text-green-400" width={20} /> */}
          </div>
          <div className="flex flex-row gap-5 justify-items-center justify-between">
            <p className="text-xs text-gray-800">
              {cls?.participants?.length} participant
              {cls?.participants?.length == 1 ? "" : "s"}
            </p>
          </div>
        </Link>
      ) : (
        <Link
          to={`/business/schools/class/${school?.id}/${campus?.id}/${cls?.id}`}
          className="text-black block lg:p-6 p-5 "
        >
          <div className="flex flex-col">
            <p className="sm:text-xl text-lg lg:text-xl flex items-center gap-2 flex-wrap">
              {cls?.name}
            </p>
            <p className="flex items-center text-sm gap-2 flex-wrap">
              {school?.name}
            </p>
            <p className="flex items-center text-sm gap-2 flex-wrap">
              {campus?.name}
            </p>

            {/* <UsersIcon className="text-green-400" width={20} /> */}
          </div>
          {/* <div className="flex flex-row gap-5 justify-items-center justify-between">
          <p className="text-xs text-gray-800">{classProfile?.students?.length} student{classProfile?.students?.length  == 1 ? '': 's'}</p>
        </div> */}
        </Link>
      )}
    </div>
  );
}

export default ClassCard;
