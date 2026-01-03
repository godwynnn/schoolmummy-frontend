import { Calendar, Clock } from "lucide-react";
import Button from "../../../../../components/Button";
import { formatDateTime } from "../../../../../utils/DateTimeFormat";

export default function TestCard({ test }) {
  return (
    <div
      key={test?.id}
      className="rounded-xl flex flex-col gap-4 border border-gray-200 p-4 cursor-pointer"
     onClick={() => {
          !test.test.completed ? navigate(`${test?.test.id}`) : null;
        }} >
      <div
      
      >
        <div className="flex items-center mb-3">
          <h3 className="text-lg font-medium text-gray-600">
            {test.test.title || "Untitled"}
          </h3>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {test.test.description || "No description"}
        </p>

        <div className="flex items-center justify-between text-gray-500 text-sm">
          <span className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            {formatDateTime(`${test.test.competition_date}`)}
          </span>
          <span className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {test.test.duration}min
          </span>
        </div>
      </div>

      <Button
        to={`${test?.test.id}`}
        disabled={test.test.completed}
        text={test.test.completed ? "completed" : "Start Test"}
      />
    </div>
  );
}
