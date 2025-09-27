import React from "react";

function AttendanceTable({ attendances }) {
  if (!attendances.length) {
    return <p>No attendance found.</p>;
  }

  return (
    <table className="w-full text-sm border">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-2 border">First Name</th>
          <th className="p-2 border">Last Name</th>
          <th className="p-2 border">Date</th>
          <th className="p-2 border">Clock-in Time</th>
          <th className="p-2 border">Clock-out Time</th>
        </tr>
      </thead>
      <tbody>
        {attendances.map((attendance, idx) => (
          <tr key={idx}>
            <td className="p-2 border">{attendance.user.first_name}</td>
            <td className="p-2 border">{attendance.user.last_name}</td>
            <td className="px-6 py-4">
              {new Date(attendance.clock_in_date_time).toLocaleDateString(
                undefined,
                {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                }
              )}
            </td>
            <td className="px-6 py-4">
              {attendance.clock_in_date_time ? (
                new Date(attendance.clock_in_date_time).toLocaleString(
                  undefined,
                  {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  }
                )
              ) : (
                <CloseOutlined className="text-gray-600" width={20} />
              )}
            </td>
            <td className="px-6 py-4 flex justify-center">
              {attendance.clock_out_date_time ? (
                new Date(attendance.clock_out_date_time).toLocaleString(
                  undefined,
                  {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  }
                )
              ) : (
                <CloseOutlined className="text-gray-600" width={20} />
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default AttendanceTable;
