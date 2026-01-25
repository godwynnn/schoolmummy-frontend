import { Card } from "flowbite-react";
import { useNavigate } from "react-router-dom";

export default function AssignmentCard({ assignment }) {
  const navigate = useNavigate();

  return (
    <Card
      key={assignment.id}
      className="flex flex-col justify-between h-full cursor-pointer hover:shadow-lg transition"
      onClick={() =>
        navigate(
          `/teacherworkspace/classrooms/${assignment.classroom.id}/manage/assignments/${assignment.id}`,
        )
      }
    >
      <div>
        <h3 className="font-medium">{assignment.title}</h3>
        {assignment.week && (
          <p className="text-sm text-gray-500 mt-1">Week {assignment.week}</p>
        )}
        <p className="text-sm text-gray-500">
          Due:{" "}
          {new Date(assignment.due_date).toLocaleString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })}
        </p>
      </div>
    </Card>
  );
}
