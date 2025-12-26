import { Link } from "react-router-dom";

function ReportItem({ report, studentProfile }) {
  return (
    <div
      className="text-sm hover:bg-teal-50 block py-2 p-3 rounded-lg"
      report_id=""
    >
      <Link
        to={`/business/schools/${studentProfile.school.id}/student/${studentProfile.user.id}/report/${report.id}`}
        className="block
             py-1 px-3"
      >
        <p className="font-medium">
          {studentProfile.user.first_name} {studentProfile.user.last_name}
        </p>
        <p className="text-sm text-gray-600">
          {report.school_class.name} - {report.academic_cycle?.name}{" "}
          {report.academic_cycle?.session?.name}
        </p>
        {/* <AccessAlarmIcon /> */}
      </Link>
    </div>
  );
}

export default ReportItem;
