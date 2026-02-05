import { PDFDownloadLink } from "@react-pdf/renderer";
import Button from "../../../../../components/Button";
import CircularLoading from "../../../../../components/CircularLoading";
import DateRangePicker from "../../../../sms/components/DateRangePicker";
import PaginationControls from "../../../../sms/components/PaginationControls";
import AttendancePDF from "./AttendancePDF";
import AttendanceRow from "./AttendanceRow";

export default function AttendanceRecords({
  classProfile,
  records,
  pagination,
  dateRange,
  setDateRange,
  isLoading,
  fetchRecords,
}) {
  return (
    <div className="bg-white mt-5">
      <div className="flex flex-col md:flex-row gap-2 flex-wrap items-center justify-between mb-4">
        <DateRangePicker value={dateRange} onChange={setDateRange} />
        {records?.length > 0 && (
          <PDFDownloadLink
            document={
              <AttendancePDF
                records={records}
                campus={classProfile.campus}
                school={classProfile.school}
              />
            }
            fileName={`attendance_${classProfile.school_class?.name || "campus"}_${dateRange.start || ""}_${dateRange.start || ""}.pdf`}
          >
            {({ loading }) =>
              loading ? (
                <CircularLoading />
              ) : (
                <Button
                  disabled={isLoading}
                  color="sky"
                  text={"Download PDF"}
                />
              )
            }
          </PDFDownloadLink>
        )}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-10">
          <CircularLoading />
        </div>
      ) : records.length === 0 ? (
        <p className="text-center text-gray-600 text-sm py-10">
          No records found. Try changing date range
        </p>
      ) : (
        <div className="overflow-x-auto rounded-md">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="py-2 px-4">User</th>
                <th className="py-2 px-4">Status</th>
                <th className="py-2 px-4">Absence Reason</th>
                <th className="py-2 px-4">Date</th>
                <th className="py-2 px-4">Time In</th>
                <th className="py-2 px-4">Time Out</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <AttendanceRow key={record.id} record={record} />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pagination?.total_pages > 1 && (
        <PaginationControls
          pagination={pagination}
          onPageChange={fetchRecords}
        />
      )}
    </div>
  );
}
