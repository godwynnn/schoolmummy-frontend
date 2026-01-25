import { Link } from "react-router-dom";
import CustomBadge from "../../../../components/CustomBadge";
import { useUserContext } from "../../../../contexts/UserContext";

function ClassroomCard({ classroom }) {
  const { user } = useUserContext();
  return (
    <div
      className="rounded-xl relative hover:bg-teal-50
    border-neutral-100 border "
    >
      <Link
        to={`/teacherworkspace/classrooms/${classroom?.id}`}
        className="text-black block lg:p-6 p-5 "
      >
        <div className="flex flex-col gap-1">
          <p className="flex items-center gap-2 flex-wrap">{classroom?.name}</p>
          {user.id == classroom.user.id && (
            <CustomBadge className={"absolute top-2 right-2"} text={"Admin"} />
          )}
          {/* <UsersIcon className="text-green-400" width={20} /> */}
        </div>
        <div className="flex flex-row gap-5 justify-items-center justify-between">
          <p className="text-xs text-gray-800">
            {classroom?.participants?.length} participant
            {classroom?.participants?.length == 1 ? "" : "s"}
          </p>
          {/* <PersonOutline className="text-green-400" fontSize={',medium'} /> */}
        </div>
      </Link>
    </div>
  );
}

export default ClassroomCard;
