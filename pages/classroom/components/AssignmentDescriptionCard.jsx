import React from "react";
import { Card } from "flowbite-react";

export default function AssignmentDescriptionCard({ description }) {
  return (
    <Card>
      <h2 className="text-lg font-semibold mb-2">Description</h2>
      <p className="text-gray-700 text-sm whitespace-pre-line">{description}</p>
    </Card>
  );
}
