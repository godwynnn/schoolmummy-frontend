import { Badge, Card } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import CustomBadge from "../../../components/CustomBadge";
import { ENDPOINT } from "../../../utils/env";

export default function StudentSubmissionCard({ user, schoolProfile }) {
  const { submissions } = user;
  const latest = submissions[submissions.length - 1];
const navigate = useNavigate() 
  return (
    <Card className="flex w-full md:w-2/3 lg:w-1/2 relative cursor-pointer" onClick={()=>
        navigate(`/teacher-workspace/school/${schoolProfile.id}/class/${schoolProfile.class_profile.id}/assignment/${latest.assignment}/submissions/${latest.user.id}`)
    }>
      <div className="flex flex-row gap-4 w-full items-center">
        <div className="relative">
            {
                latest?.user?.avatar?
                <img
                  src={
                    ENDPOINT + (latest?.user?.avatar || "")
                  }
                  alt={latest?.user?.first_name}
                  className="w-10 h-10 rounded-full object-cover"
                  onError={(e) => (e.target.src = "")}
                />
                :
                  <div  className="w-10 h-10 rounded-full items-center justify-center flex bg-blue-50">
                    <p>{latest.user?.first_name[0] || 'SM'}</p>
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

        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold">
            {latest?.user?.first_name}{" "}
            {latest?.user?.last_name}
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
          <p className="mt-1">
            
            {submissions.find((sub)=>sub.is_graded) ?<CustomBadge text={'Graded'} status={'success'} />:<CustomBadge text={"Not grade"} status="danger" />}
          </p>
        </div>
      </div>
    </Card>
  );
}
