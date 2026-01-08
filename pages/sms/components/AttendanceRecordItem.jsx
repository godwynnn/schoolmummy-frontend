// components/AttendanceRecordItem.jsx
export default function AttendanceRecordItem({ record }) {
  const {
    user,
    clock_in_date_time,
    clock_out_date_time,
    is_clocked_in,
    is_clocked_out,
  } = record;

  return (
    <div className="border border-gray-200 rounded-lg p-4 shadow-sm flex flex-col md:flex-row justify-between">
      <div>
        <p className="font-medium">
          {user?.full_name || user?.username || "Unknown User"}
        </p>
        <p className="text-sm text-gray-500">
          ID: {user?.id || "N/A"} — Campus: {record.campus_name || "-"}
        </p>
      </div>

      <div className="text-sm text-gray-700 mt-2 md:mt-0">
        <p>
          <strong>Clock In:</strong>{" "}
          {clock_in_date_time
            ? new Date(clock_in_date_time).toLocaleString()
            : "—"}
        </p>
        <p>
          <strong>Clock Out:</strong>{" "}
          {clock_out_date_time
            ? new Date(clock_out_date_time).toLocaleString()
            : "—"}
        </p>

        <div className="mt-1">
          <span
            className={`text-xs px-2 py-1 rounded ${
              is_clocked_out
                ? "bg-green-100 text-green-700"
                : is_clocked_in
                ? "bg-yellow-100 text-yellow-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {is_clocked_out
              ? "Clocked Out"
              : is_clocked_in
              ? "Clocked In"
              : "Inactive"}
          </span>
        </div>
      </div>
    </div>
  );
}
