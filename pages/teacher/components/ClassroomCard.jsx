
import { PersonOutline } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useUserContext } from "../../../contexts/UserContext";
import CustomBadge from "../../../components/CustomBadge";

function ClassroomCard({ classroom }) {
  const {user} = useUserContext()
  return (
    <div className="rounded-xl relative bg-gray-50 hover:bg-gray-100
    border-neutral-100 border ">
      <Link to={`/e-classrooms/${classroom?.id}`} className="text-black block lg:p-6 p-5 ">
        <div className="flex flex-col gap-1">
          <p className="sm:text-xl text-lg lg:text-xl flex items-center gap-2 flex-wrap">
            {classroom?.name} {user.id == classroom.user.id && <CustomBadge text={'Admin'} />}
          </p>
         
          {/* <UsersIcon className="text-green-400" width={20} /> */}
        </div>
        <div className="flex flex-row gap-5 justify-items-center justify-between">
          <p className="text-xs text-gray-800">{classroom?.participants?.length} participant{classroom?.participants?.length  == 1 ? '': 's'}</p>
          {/* <PersonOutline className="text-green-400" fontSize={',medium'} /> */}
        </div>
      </Link>
    </div>
  );
}

export default ClassroomCard;
