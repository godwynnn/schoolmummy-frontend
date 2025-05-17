import { CheckCircleIcon, XMarkIcon } from "@heroicons/react/24/outline";

import React from "react";

function PinItem({ pin }) {

  return (
    <tr className="bg-white border-b   border-gray-200 hover:bg-gray-50 :bg-gray-600 text-center">

      <td className="px-6 py-4">{pin.pin}</td>
      <td className="px-6 py-4">{pin.is_used ?<CheckCircleIcon color="green" width={20} />:<XMarkIcon color="gray" width={20} />}</td>
      {/* <td className="px-6 py-4 flex justify-center">{pin.clock_out_date_time?new Date(pin.clock_out_date_time).toLocaleTimeString():<XMarkIcon color="gray" width={20} />}</td> */}
  
    </tr>
  );
}

export default PinItem;
