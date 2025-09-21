
import { PersonOutline } from "@mui/icons-material";
import { Link } from "react-router-dom";

function ClassroomCard({ classroom }) {
  return (
    <div className="rounded-xl relative
    border-neutral-100 border bg-white ">
      <Link to={`/e-classrooms/${classroom?.id}`} className="text-black block lg:p-6 p-5 ">
        <div className="flex flex-col gap-1">
          <p className="sm:text-xl text-lg lg:text-xl font-semibold">
            {classroom?.name}
          </p>
         
          {/* <UsersIcon className="text-green-400" width={20} /> */}
        </div>
        <div className="flex flex-row gap-5 justify-items-center justify-between">
          <p className="text-lg text-gray-800">{classroom?.participants?.length}</p>
          <PersonOutline className="text-green-400" fontSize={',medium'} />
        </div>
      </Link>
    </div>
  );
}

export default ClassroomCard;
