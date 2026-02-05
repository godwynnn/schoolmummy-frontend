export default function AttendanceRow({ record }) {
  const formatTime = (datetime) =>
    datetime
      ? new Date(datetime).toLocaleString(undefined, {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      : "—";
  const formatDate = (datetime) =>
    datetime
      ? new Date(datetime).toLocaleDateString(undefined, {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "—";

  return (
    <tr className="even:bg-gray-50 odd:bg-white">
      <td className="py-2 px-4">
        {record.user?.first_name} {record.user?.last_name}
      </td>
      <td
        className={`py-2 px-4 capitalize ${record.status == "present" ? "text-green-600" : "text-red-600"}`}
      >
        {record.status}
      </td>
      <td
        className={`py-2 px-4 capitalize ${record.status == "present" ? "text-green-600" : "text-red-600"}`}
      >
        {record.absence_reason}
      </td>
      <td className="py-2 px-4">
        {record.status == "present" && formatDate(record.clock_in_date_time)}
      </td>
      <td className="py-2 px-4">
        {record.status == "present" && formatTime(record.clock_in_date_time)}
      </td>
      <td className="py-2 px-4">
        {record.status == "present" && formatTime(record.clock_out_date_time)}
      </td>
      {/* <td className="py-2 px-4">
        {record.is_clocked_in && !record.is_clocked_out ? (
          <span className="text-sky-700 font-medium">Clocked In</span>
        ) : record.is_clocked_out ? (
          <span className="text-gray-500 font-medium">Clocked Out</span>
        ) : (
          <span className="text-red-500 font-medium">Absent</span>
        )}
      </td> */}
    </tr>
  );
}
