import { MapPinHouse } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import { ENDPOINT } from "../../../utils/env";

function SchoolsCard({ schools }) {
  const navigate = useNavigate();

  return (
    <>
      {schools.map((school, idx) => (
        <div
          className="p-6 border border-gray-200 rounded-lg cursor-pointer flex flex-col gap-1"
          onClick={() => navigate(`/s/${school?.slug}`)}
          key={school?.id}
        >
          <div className="flex items-center justify-between">
            <img
              src={ENDPOINT + school.branding.logo.file}
              alt={school.name}
              className="w-11 h-11 rounded-xl object-cover"
            />
            <Button
              to={`/s/${school?.slug}`}
              variant="ghost"
              text={"Learn more"}
            />
          </div>
          <p className="text-xl font-bold text-gray-700 :text-white capitalize text-capitalize">
            {school?.name}
          </p>
          <div className="flex items-center gap-1 text-gray-500 :text-gray-400 text-sm">
            <MapPinHouse size={15} />
            <span>{school?.location}</span>
          </div>
          <p className="text-gray-600 :gray-sky-400 text-sm leading-relaxed line-clamp-2">
            {school.branding.about_us}
          </p>
        </div>
      ))}
    </>
  );
}

export default SchoolsCard;
