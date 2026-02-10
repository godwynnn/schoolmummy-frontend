import { useNavigate } from "react-router-dom";
import { formatDateTime } from "../../../../utils/DateTimeFormat";

function RevisionCard({ revision }) {
  const navigate = useNavigate();
  return (
    <>
      <div
        onClick={() => navigate(`/studentarea/revision/${revision?.id}`)}
        key={revision?.id}
        className="flex cursor-pointer hover:bg-gray-50 flex-col bg-white  
        w-full border-b border-gray-100 overflow-hidden  transition-shadow group p-3 py-2"
      >
        <div className="">
          <div className="flex gap-1 justify-between items-center">
            <p className="font-normal text-black">{revision?.title}</p>
            <div className="">
              <span className=" text-gray-700 text-sm">
                {formatDateTime(revision?.date_time_created)}
              </span>
            </div>
          </div>
          <p className="text-gray-700 dark:text-gray-400 text-sm">
            {revision?.introduction?.slice(0, 35)}...
          </p>
        </div>
      </div>
    </>
  );
}

export default RevisionCard;
