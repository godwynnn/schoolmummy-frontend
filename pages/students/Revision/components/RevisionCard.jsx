import { useNavigate } from "react-router-dom";
import { formatDateTime } from "../../../../utils/DateTimeFormat";

function RevisionCard({ revision }) {
  const navigate = useNavigate();
  return (
    <>
      <div
        onClick={() => navigate(`/studentarea/revision/${revision?.id}`)}
        key={revision?.id}
        className="flex cursor-pointer hover:bg-gray-50 flex-col rounded-xl bg-white  
        w-full max-w-3xl border border-gray-100 overflow-hidden  transition-shadow group p-3 py-2"
      >
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-[#0d1b1a] text-lg font-normal">
              {revision?.title}
            </p>

            {/* <div className="">
              <span className=" text-gray-900 rounded-full p-1 px-2 text-[10px] bg-gray-100">
                {formatDateTime(revision?.date_time_created)}
              </span>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}

export default RevisionCard;
