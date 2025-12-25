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
import { useSchoolsContext } from "../../contexts/business/schools/SchoolsContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { submitRequest } from "../../utils/submitRequest";
import AttendanceRecords from "./components/AttendanceRecords";
import SchoolAttendanceSettings from "./components/SchoolAttendanceSettings";

export default function ManageSchoolAttendance() {
  const { sid: schoolId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [school, setSchool] = useState(null);
  const [activeTab, setActiveTab] = useState("");
  const { schools } = useSchoolsContext();

  // ✅ Shared states (lifted)
  const [records, setRecords] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const {isLoading, setIsLoading} = useLoadingContext();

  useEffect(() => {
    if (schools) {
      setSchool(() => schools.find((s) => s.id == schoolId) || "");
    }
  }, [schools, schoolId]);

  // ✅ Attendance fetcher
  const fetchRecords = useCallback(
    (page = 1) => {
      if (!schoolId) return;

      submitRequest({
        url: "/academy/school-attendances",
        method: "GET",
        setIsLoading,
        params: {
          school_id: schoolId,
          start_date: dateRange.start,
          end_date: dateRange.end,
          page,
        },
        onSuccess: (res) => {
          setRecords(res?.attendances || []);
          setPagination(res?.pagination || {});
        },
        onError: (res) => {
          toast.error(res.error || "Failed to load records")},
      });
    },
    [schoolId, dateRange]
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
          schoolId={schoolId}
          school={school}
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
        <SchoolAttendanceSettings
          school={school}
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
  if (school == null || school == null)
    return (
      <section className="relative container mx-auto p-4">
        <CircularLoading />
      </section>
    );

  if (school === false)
    return (
      <section className="container text-center py-10">
        <p className="text-gray-600">Unable to load school attendance data.</p>
      </section>
    );

  return (
    <section className="relative container">
      <div className="pb-3 p-2">
        <span className="text-gray-600 text-sm">Manage school attendance</span>
        <p className="text-lg font-semibold">{school?.name}</p>
      </div>

      <Tabs key={activeTab} value={activeTab}>
        <TabsHeader
          className="rounded-none bg-transparent p-0 flex flex-row flex-wrap gap-3"
          indicatorProps={{
            className:
              "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none",
          }}
        >
          {tabs.map(({ label, value }) => (
            <Tab
              key={value}
              value={value}
              onClick={() => handleTabClick(value)}
              className={`${
                activeTab === value ? "text-teal-700" : ""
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
