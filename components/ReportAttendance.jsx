import React from "react";

function ReportAttendance({ report }) {
  return (
    <div className="mt-2 bg-gray-50 p-2 border h-24 overflow-hidden w-sm">
      <p className="font-semibold font-sm-14  ">Attendance</p>{" "}
      <div className="flex flex-row gap-2 text-sm">
        <div>
          <p>
            <strong className="text-blue-600">Term Days: </strong>
            {report.term_days}
          </p>
        </div>
        <div>
          <p>
            <strong className="text-green-600">Present: </strong>
            {report.days_present}
          </p>
        </div>
        <div>
          <p >
            <strong className="text-red-600">Absent: </strong>
            {report.days_absent}
          </p>
        </div>
      </div>
      {/* <table className="text-gray-800 bg-gray-50 p-5 text-center border">
        <thead className="text-gray-800 bg-gray-200">
          <tr>
            {" "}
            <th className="p-1 px-3 border">Total</th>
            <th className="p-1 px-3 border">Present</th>
            <th className="p-1 px-3 border">Absent</th>
          </tr>
        </thead>
        <tbody className="">
          <tr className="border">
            <td className="p-1 px-3 border">{report.term_days}</td>
            <td className="p-1 px-3 border">{report.days_present}</td>
            <td className="p-1 px-3 border">{report.days_absent}</td>
          </tr>
        </tbody>
      </table> */}
    </div>
  );
}

export default ReportAttendance;
