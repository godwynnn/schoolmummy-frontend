import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { submitRequest } from "../../utils/submitRequest";
import AttendanceRecords from "./components/AttendanceRecords";
import AttendanceSettings from "./components/AttendanceSettings";

export default function ManageCampusAttendance() {
  const { sid: schoolId, cid: campusId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
  const [activeTab, setActiveTab] = useState("");

  // ✅ Shared states (lifted)
  const [records, setRecords] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const { isLoading, setIsLoading } = useLoadingContext();

  // ✅ Fetch school + campus info
  useEffect(() => {
    document.title = "Campus Attendance - SchoolMummy";
    if (campusId && schoolId) {
      submitRequest({
        url: "/academy/school-campus-profile",
        method: "GET",
        params: { campus_id: campusId, school_id: schoolId },
        onSuccess: (response) => {
          setCampus(response.profile?.campus || false);
          setSchool(response.profile || false);
        },
        onError: () => {
          setCampus(false);
          setSchool(false);
        },
      });
    }
  }, [campusId, schoolId]);

  // ✅ Attendance fetcher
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
      });
    },
    [campusId, dateRange],
  );

  // ✅ Fetch on mount
  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  // ✅ Re-fetch when date range changes
  useEffect(() => {
    if (dateRange.start && dateRange.end) fetchRecords();
  }, [dateRange, fetchRecords]);

  const tabs = [
    {
      label: "Records",
      value: "records",
      content: (
        <AttendanceRecords
          campusId={campusId}
          campus={campus}
          schoolId={schoolId}
          records={records}
          pagination={pagination}
          dateRange={dateRange}
          setDateRange={setDateRange}
          isLoading={isLoading}
          fetchRecords={fetchRecords}
        />
      ),
    },
    {
      label: "Settings",
      value: "settings",
      content: (
        <AttendanceSettings
          schoolId={schoolId}
          campusId={campusId}
          campus={campus}
        />
      ),
    },
  ];

  const handleTabClick = (value) => {
    if (value === activeTab) return;
    setActiveTab(value);
    navigate(`?tab=${value}`, { replace: false });
  };

  // ✅ Manage tab from query
  useEffect(() => {
    if (!tabs.length) return;
    const query = new URLSearchParams(location.search);
    const tabFromUrl = query.get("tab");
    const validValues = tabs.map((d) => d.value);
    const first = validValues[0];
    const selected = validValues.includes(tabFromUrl) ? tabFromUrl : first;
    setActiveTab(selected);
    if (tabFromUrl !== selected) {
      navigate(`?tab=${selected}`, { replace: true });
    }
  }, [location.search, navigate]);

  // ✅ Loading states
  if (campus == null || school == null)
    return (
      <section className="relative container mx-auto p-4">
        <CircularLoading />
      </section>
    );

  if (campus === false || school === false)
    return (
      <section className="container text-center py-10">
        <p className="text-gray-600">Unable to load campus attendance data.</p>
      </section>
    );

  return (
    <section className="relative container">
      <div className="pb-3 p-2">
        <span className="text-gray-600 text-sm">Manage campus attendance</span>
        <p className="text-lg font-semibold">{campus?.name}</p>
        <p className="text-sm">{school?.name}</p>
      </div>

      <Tabs key={activeTab} value={activeTab}>
        <TabsHeader
          className="rounded-none bg-transparent p-0 flex flex-row flex-wrap gap-3"
          indicatorProps={{
            className:
              "bg-transparent border-b-2 border-sky-700 shadow-none rounded-none",
          }}
        >
          {tabs.map(({ label, value }) => (
            <Tab
              key={value}
              value={value}
              onClick={() => handleTabClick(value)}
              className={`${
                activeTab === value ? "text-sky-700" : ""
              } w-max text-sm p-2`}
            >
              {label}
            </Tab>
          ))}
        </TabsHeader>

        <TabsBody>
          {tabs.map(({ value, content }) => (
            <TabPanel key={value} value={value}>
              {content}
            </TabPanel>
          ))}
        </TabsBody>
      </Tabs>
    </section>
  );
}
