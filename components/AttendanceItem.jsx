
import { CloseOutlined } from "@mui/icons-material";
import React from "react";

function AttendanceItem({ attendance }) {
  return (
    <tr className="bg-white border-b   border-gray-200 hover:bg-gray-50 :bg-gray-600 text-center">
      <td className="px-6 py-4">
        {new Date(attendance.clock_in_date_time).toLocaleDateString(undefined, {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}
      </td>
      <td className="px-6 py-4">
        {attendance.clock_in_date_time ? (
          new Date(attendance.clock_in_date_time).toLocaleString(undefined, {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })
        ) : (
          <CloseOutlined className="text-gray-600"  width={20} />
        )}
      </td>
      <td className="px-6 py-4 flex justify-center">
        {attendance.clock_out_date_time ? (
          new Date(attendance.clock_out_date_time).toLocaleString(undefined, {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })
        ) : (
          <CloseOutlined className="text-gray-600" width={20} />
        )}
      </td>
      {/* <td className="px-6 py-4">{attendance.is_clocked_in?<CheckCircleIcon className="text-gray-600" " width={20} />:<XCircleIcon className="text-gray-600"  width={20}  />}</td>
      <td className="px-6 py-4">{attendance.is_clocked_out?<CheckCircleIcon color="green" width={20} />:<XCircleIcon color="gray" width={20} />}</td>
       */}
    </tr>
  );
}

export default AttendanceItem;
