import React from "react";
import { Card, Badge } from "flowbite-react";
import { ENDPOINT } from "../../../utils/env";
import { useNavigate } from "react-router-dom";

export default function StudentSubmissionCard({ student }) {
  const { submissions } = student;
  const latest = submissions[submissions.length - 1];
const navigate = useNavigate() 
  return (
    <Card className="flex w-full md:w-2/3 lg:w-1/2 relative cursor-pointer" onClick={()=>
        navigate(`/sms/teacher/e-classroom/assignment/submission/${latest.assignment}/${latest.student.id}`)
    }>
      <div className="flex flex-row gap-4 w-full items-center">
        <div className="relative">
            {
                latest?.student?.passport_photograph?
                <img
                  src={
                    ENDPOINT + (latest?.student?.passport_photograph || "")
                  }
                  alt={latest?.student?.user?.first_name}
                  className="w-10 h-10 rounded-full object-cover"
                  onError={(e) => (e.target.src = "")}
                />
                :
                  <div  className="w-10 h-10 rounded-full items-center justify-center flex bg-blue-50">
                    <p>{latest.student.user?.first_name[0] || 'SM'}</p>
                  </div>

            }
          {submissions.length > 1 && (
            <Badge
              color="info"
              className="absolute -top-2 -right-2 text-xs px-2 py-0.5"
            >
              {submissions.length}
            </Badge>
          )}
        </div>

        <div>
          <h3 className="text-sm font-semibold">
            {latest?.student?.user?.first_name}{" "}
            {latest?.student?.user?.last_name}
          </h3>
          <p className="text-xs text-gray-500">
            Last submitted on{" "}
            {new Date(latest?.date_time_added).toLocaleString(undefined, {
              year: "numeric",
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })}
          </p>
        </div>
      </div>
    </Card>
  );
}
