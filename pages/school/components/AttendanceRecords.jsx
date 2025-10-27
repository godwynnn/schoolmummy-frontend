import { PDFDownloadLink } from "@react-pdf/renderer";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSchoolProfilesContext } from "../../../contexts/school/SchoolProfilesContext";
import { submitRequest } from "../../../utils/submitRequest";
import AttendancePDF from "./AttendancePDF";
import AttendanceRow from "./AttendanceRow";
import DateRangePicker from "./DateRangePicker";
import PaginationControls from "./PaginationControls";

export default function AttendanceRecords({ campusId, campus, schoolId }) {
  const [records, setRecords] = useState([]);
  const [pagination, setPagination] = useState(null);
  const { isLoading, setIsLoading } = useLoadingContext();
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const { schoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);

  useEffect(() => {
    if (schoolProfiles && schoolId) {
      setSchool(schoolProfiles.find((sp) => sp.id == schoolId));
    }
  }, [schoolProfiles]);
  const fetchRecords = useCallback(
    (page = 1) => {
      if (!campusId) return;

      submitRequest({
        url: "/attendance/campus",
        method: "GET",
        setIsLoading,
        params: {
          campus_id: campusId,
          start_date: dateRange.start,
          end_date: dateRange.end,
          page,
        },
        onSuccess: (res) => {
          setRecords(res?.attendances || []);
          setPagination(res?.pagination || {});
        },
        onError: (err) => toast.error(err.message || "Failed to load records"),
        onFinally: () => setIsLoading(false),
      });
    },
    [campusId, dateRange]
  );

  // ✅ Fetch on mount
  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  // ✅ Re-fetch when date range changes
  useEffect(() => {
    if (dateRange.start && dateRange.end) fetchRecords();
  }, [dateRange, fetchRecords]);

  if (isLoading)
    return (
      <div className="flex justify-center py-10">
        <CircularLoading />
      </div>
    );

  return (
    <div className="bg-white">
      <div className="flex flex-col md:flex-row gap-2 flex-wrap items-center justify-between mb-4">
        <DateRangePicker value={dateRange} onChange={setDateRange} />
        {records?.length > 0 && (
          <PDFDownloadLink
            document={
              <AttendancePDF
                records={records}
                campus={campus}
                school={school}
              />
            }
            fileName={`attendance_${campus?.name || "campus"}.pdf`}
          >
            {({ loading }) =>
              loading ? (
                <CircularLoading />
              ) : (
                <Button
                  disabled={isLoading}
                  color="teal"
                  text={"Download PDF"}
                />
              )
            }
          </PDFDownloadLink>
        )}
      </div>

      {records.length === 0 ? (
        <p className="text-center text-gray-600 text-sm py-10">
          No records found. Try changing date range
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left border-t">
            <thead className="bg-gray-50 text-gray-700">
              <tr>
                <th className="py-2 px-4">User</th>
                <th className="py-2 px-4">Clock In</th>
                <th className="py-2 px-4">Clock Out</th>
                <th className="py-2 px-4">Status</th>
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
