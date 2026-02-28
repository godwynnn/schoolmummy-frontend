import { MapPinHouse } from "lucide-react";
import Button from "../../../components/Button";

function SchoolsCard({ schools }) {
  return (
    <>
      {schools.map((school, idx) => (
        <div className="p-6 border border-gray-200 rounded-lg" key={school?.id}>
          {/* <div className="flex items-start justify-between mb-4">
            <span className="px-3 py-1 bg-green-100 :bg-green-900/30 text-green-700 :text-green-400 text-[10px] font-bold rounded-full uppercase tracking-widest">
              Open Enrollment
            </span>
          </div> */}
          <h3 className="text-xl font-bold mb-1 text-gray-700 :text-white capitalize text-capitalize">
            {school?.name}
          </h3>
          <div className="flex items-center gap-1 text-gray-500 :text-gray-400 text-sm mb-4">
            <MapPinHouse size={15} />
            <span>{school?.location}</span>
          </div>
          <p className="text-gray-600 :gray-sky-400 text-sm leading-relaxed mb-6 line-clamp-2">
            {school.branding.about_us}
          </p>

          <div className="grid grid-cols-1 gap-3">
            <Button
              to={`/s/${school?.slug}`}
              variant="outline"
              text={"View Details"}
            />

            {/* <button className="py-2.5 rounded-lg bg-white border-2 border-sky-500 text-sky-500 text-sm font-bold hover:brightness-110 shadow-md shadow-primary/20 transition-all">Enroll</button> */}
          </div>
        </div>
      ))}
    </>
  );
}

export default SchoolsCard;
