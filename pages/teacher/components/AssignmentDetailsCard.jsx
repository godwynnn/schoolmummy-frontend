import React from "react";
import { Card } from "flowbite-react";

export default function AssignmentDetailsCard({ assignment }) {
  return (
    <Card>
      <div className="space-y-2">
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Week:</span> {assignment.week}
        </p>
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
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Class:</span>{" "}
          {assignment.class?.section?.name} {assignment.class?.index}
        </p>
      </div>
    </Card>
  );
}
