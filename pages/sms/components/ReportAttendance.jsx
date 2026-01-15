
function ReportAttendance({ report }) {
  return (
    <div className="mt-2 bg-gray-50 w-sm">
      <table className="text-gray-800 p-1 text-center border border-gray-400 w-full text-xs">
        <thead className="text-gray-800 bg-gray-200 p-1">
          <tr>
            {" "}
            <th colSpan={3} className="p-1 border border-gray-400">Attendance</th>
  
          </tr>
          <tr>
            {" "}
            <th className="p-1 border border-gray-400">TOTAL</th>
            <th className="p-1 border border-gray-400">PRSENT</th>
            <th className="p-1 border border-gray-400">ABSENT</th>
          </tr>
        </thead>
        <tbody className="">
          <tr className="border border-gray-400 odd:bg-white even:bg-gray-100">
            <td className="p-1 border border-gray-400">{report.term_days || 60}</td>
            <td className="p-1 border border-gray-400"> {report.days_present || 60}</td>
            <td className="p-1 border border-gray-400"> {report.days_absent} </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default ReportAttendance;
