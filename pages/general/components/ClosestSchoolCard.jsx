import { Car, Footprints, MapPin, MapPinHouse } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import { ENDPOINT } from "../../../utils/env";

export default function ClosestSchoolCard({ school }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/s/${school?.slug}`)}
      key={school.id}
      className="flex items-center justify-center gap-4 cursor-pointer p-4 border border-gray-200 bg-white rounded-xl hover:shadow-md transition"
    >
      <div className="flex-1 gap-2 flex flex-col">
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
        <p className="font-semibold text-gray-800 leading-none">
          {school.name}
        </p>
        <div className="flex items-center gap-1 text-gray-500 :text-gray-400 text-sm">
          <MapPinHouse size={15} />
          <span>{school?.location}</span>
        </div>
        {school.branding.about_us && (
          <p className="text-gray-600 :gray-sky-400 text-sm leading-relaxed line-clamp-2">
            {school.branding.about_us}
          </p>
        )}
        {school?.distance && (
          <div className="text-xs text-gray-500 flex items-center gap-2">
            {/* Distance */}
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-primary" />
              <span>{Number(school.distance.km).toFixed(2)} km away</span>
            </div>

            {/* Walk Time */}
            <div className="flex items-center gap-2">
              <Footprints size={14} />
              <span>{school.distance.walk_time}</span>
            </div>

            {/* Drive Time */}
            <div className="flex items-center gap-2">
              <Car size={14} />
              <span>{school.distance.drive_time}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
