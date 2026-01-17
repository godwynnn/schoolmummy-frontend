import { QrCode } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useOutletContext } from "react-router-dom";
import Button from "../../../../components/Button";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import UpgradeInfoCard from "../../../../HOCS/UpgradeInfoCard";
import { submitRequest } from "../../../../utils/submitRequest";
import AttendanceRecords from "./components/AttendanceRecords";
import MarkAttendance from "./components/Markttendance";

export default function ManageSTudentAttendance() {
  const [activeTab, setActiveTab] = useState("records");
  const { classProfile } = useOutletContext();
  const { setModalStatus } = useModalContext();

  // ✅ Shared states (lifted)
  const [records, setRecords] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const { isLoading, setIsLoading } = useLoadingContext();

  // ✅ Attendance fetcher
  const fetchRecords = useCallback(
    (page = 1) => {
      submitRequest({
        url: "/attendance/class",
        method: "GET",
        setIsLoading,
        params: {
          school_id: classProfile.school.id,
          school_class_id: classProfile.school_class.id,
          campus_id: classProfile.campus.id,
          start_date: dateRange.start,
          end_date: dateRange.end,
          page,
        },
        onSuccess: (res) => {
          console.log(res.attendances);
          setRecords(res?.attendances || []);
          setPagination(res?.pagination || {});
        },
        onError: (res) => {
          toast.error(res.error || "Failed to load records");
        },
      });
    },
    [dateRange]
  );

  // ✅ Fetch on mount
  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  useEffect(() => {
    fetchRecords();
  }, []);

  // ✅ Re-fetch when date range changes

  const handleTabClick = (value) => {
    if (value === activeTab) return;
    setActiveTab(value);
  };

  return (
    <UpgradeInfoCard
      requiredPlan="premium"
      activePlan={classProfile.school.plan?.name}
      element={
        <section className="">
          <div className="">
            <span className="font-semibold text-xl ">Class Attendance</span>
          </div>
          <div className="flex gap-2 items-center justify-end">
            <Button
              text={"Mark"}
              Icon={QrCode}
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <MarkAttendance
                      classProfile={classProfile}
                      setAttendances={setRecords}
                    />
                  ),
                  title: "Mark Attendance",
                }))
              }
            />
          </div>
          <AttendanceRecords
            classProfile={classProfile}
            records={records}
            pagination={pagination}
            dateRange={dateRange}
            setDateRange={setDateRange}
            isLoading={isLoading}
            fetchRecords={fetchRecords}
          />
        </section>
      }
    />
  );
}
