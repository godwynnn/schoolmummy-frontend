import { XMarkIcon } from "@heroicons/react/24/outline";

import React from "react";

function AttendanceItem({ attendance }) {

  return (
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 text-center">

      <td className="px-6 py-4">{new Date(attendance.clock_in_date_time).toLocaleDateString()}</td>
      <td className="px-6 py-4">{attendance.clock_in_date_time ?new Date(attendance.clock_in_date_time).toLocaleTimeString():<XMarkIcon color="gray" width={20} />}</td>
      <td className="px-6 py-4 flex justify-center">{attendance.clock_out_date_time?new Date(attendance.clock_out_date_time).toLocaleTimeString():<XMarkIcon color="gray" width={20} />}</td>
      {/* <td className="px-6 py-4">{attendance.is_clocked_in?<CheckCircleIcon color="green" width={20} />:<XCircleIcon color="gray" width={20}  />}</td>
      <td className="px-6 py-4">{attendance.is_clocked_out?<CheckCircleIcon color="green" width={20} />:<XCircleIcon color="gray" width={20} />}</td>
       */}

    </tr>
  );
}

export default AttendanceItem;
