import Button from "../Button";
import CampusCard from "./CampusCard";

function Campuses({ school }) {
  return school.campuses?.length > 0 ? (
    <>
      <div className="w-full">
        <Button
          text={"Add campus"}
          to={`/business/schools/add-campus/${school?.id}`}
        />
      </div>
      <div className="mt-5">
        <div className="w-full flex flex-wrap gap-2 justify-between">
          {school.campuses.map((campus) => (
            <CampusCard campus={campus} />
          ))}
        </div>
      </div>
    </>
  ) : (
    <>
      <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
        <div>No campus added</div>
        <Button
          text={"Add campus"}
          to={`/business/schools/add-campus/${school.id}`}
          className={"mt-5"}
        />
      </div>
    </>
  );
}

export default Campuses;
