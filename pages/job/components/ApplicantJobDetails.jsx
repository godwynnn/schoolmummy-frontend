import { CheckOutlined } from "@mui/icons-material";
import Button from "../../../components/Button";
import JobInfo from "./JobInfo";

export default function ApplicantJobDetails({ job, jobApplication }) {
  return (

        <div className="flex-1 flex-row flex-wrap flex gap-1 p-2">
         <JobInfo job={job} />
          <div>
            {jobApplication ? (
              <p className="text-green-600 text-xs font-semibold flex flex-row items-center">
                <CheckOutlined fontSize="small" /> Applied
              </p>
            ) : (
              <Button to={`/job/apply/${job?.id}`} text={"Apply"} />
            )}
          </div>
          {/* {<JobParameters job={job} />} */}
        </div>

   
  );
}