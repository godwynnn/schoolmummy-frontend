import {
    Tab,
    TabPanel,
    Tabs,
    TabsBody,
    TabsHeader,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import Input from "../../../components/Input";
import { submitRequest } from "../../../utils/submitRequest";

export default function ManageCampusAttendance() {
  const { sid: schoolId, cid: campusId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
  const [attendanceDays, setAttendanceDays] = useState([]);
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [isLoading, setIsLoading] = useState(false);

  const [data, setData] = useState([]);
  const [activeTab, setActiveTab] = useState("");

  // Fetch school + campus info
  useEffect(() => {
    document.title = "Campus Attendance - SchoolMummy";
    if (campusId && schoolId) {
      submitRequest({
        url: "/academy/school-campus-profile",
        method:'GET',
        params: { campus_id: campusId, school_id: schoolId },
        onSuccess: (response) => {
          if (response.profile) {
            setCampus(response.profile.campus);
            setSchool(response.profile);
          } else {
            setCampus(false);
            setSchool(false);
          }
        },
        onError: () => {
          setCampus(false);
          setSchool(false);
        },
      });
    }
  }, [campusId, schoolId]);

  // Date range → fetch attendance
  useEffect(() => {
    if (!dateRange.start || !dateRange.end || !campusId) return;
    setIsLoading(true);
    submitRequest({
      url: "/attendance/campus-records",
      params: {
        campus_id: campusId,
        start_date: dateRange.start,
        end_date: dateRange.end,
      },
      onSuccess: (response) => {
        setAttendanceDays(response?.attendance_days || []);
        setIsLoading(false);
      },
      onError: () => {
        setAttendanceDays([]);
        setIsLoading(false);
      },
    });
  }, [dateRange, campusId]);

  // Initialize tab data once campus + school fetched
  useEffect(() => {
    if (campus && school) {
      setData([
        {
          label: "Attendance Records",
          value: "records",
          content: (
            <div className="mt-5">
              <div className="flex flex-col md:flex-row gap-3 mb-5">
                <Input
                  label="Start Date"
                  type="date"
                  value={dateRange.start}
                  onChange={(e) =>
                    setDateRange((prev) => ({
                      ...prev,
                      start: e.target.value,
                    }))
                  }
                />
                <Input
                  label="End Date"
                  type="date"
                  value={dateRange.end}
                  onChange={(e) =>
                    setDateRange((prev) => ({
                      ...prev,
                      end: e.target.value,
                    }))
                  }
                />
              </div>

              {isLoading ? (
                <CircularLoading />
              ) : attendanceDays.length > 0 ? (
                <div className="space-y-4">
                  {attendanceDays.map((day, idx) => (
                    <div
                      key={idx}
                      className="border border-gray-200 rounded-lg p-4 shadow-sm"
                    >
                      <p className="font-semibold">{day.date}</p>
                      <p className="text-sm text-gray-600">
                        {day.attendances?.length || 0} records
                      </p>

                      {day.attendances?.length > 0 && (
                        <ul className="mt-2 space-y-1 text-sm">
                          {day.attendances.map((att, i) => (
                            <li key={i}>
                              {att.student_name} — {att.status}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-600">
                  No attendance data for the selected range.
                </p>
              )}
            </div>
          ),
        },
        {
          label: "Attendance Settings",
          value: "settings",
          content: (
            <div className="mt-5">
              <p className="font-medium mb-2">Location</p>
              <p>
                This campus is located at{" "}
                <strong>Longitude:</strong> {campus?.longitude},{" "}
                <strong>Latitude:</strong> {campus?.latitude}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Use the button below to update campus location.
              </p>
              <div className="mt-3">
                <Button
                  to={`/schools/campus/set-location/${schoolId}/${campusId}`}
                  text="Update Location"
                />
              </div>
            </div>
          ),
        },
      ]);
    }
  }, [campus, school, dateRange, attendanceDays, isLoading]);

  // Manage active tab sync with URL
  useEffect(() => {
    if (!data || data.length === 0) return;

    const query = new URLSearchParams(location.search);
    const tabFromUrl = query.get("tab");
    const validValues = data.map((d) => d.value);

    if (tabFromUrl && validValues.includes(tabFromUrl)) {
      setActiveTab(tabFromUrl);
    } else {
      const first = validValues[0];
      setActiveTab(first);
      if (tabFromUrl !== first) {
        navigate(`?tab=${first}`, { replace: true });
      }
    }
  }, [data, location.search, navigate]);

  const handleTabClick = (value) => {
    if (value === activeTab) return;
    setActiveTab(value);
    navigate(`?tab=${value}`, { replace: false });
  };

  // Loading state
  if (campus == null || school == null) {
    return (
      <section className="relative container mx-auto p-4">
        <CircularLoading />
      </section>
    );
  }

  if (campus === false || school === false) {
    return (
      <section className="container text-center py-10">
        <p className="text-gray-600">Unable to load campus attendance data.</p>
      </section>
    );
  }

  return (
    <section className="relative container">
      <div className="pb-3 p-2">
        <span className="text-gray-600 text-sm">Manage campus attendance</span>
        <p className="text-2xl font-semibold">{campus?.name}</p>
        <p className="text-sm">{school?.name}</p>
      </div>

      {data.length > 0 && (
        <Tabs key={activeTab} value={activeTab}>
          <TabsHeader
            className="rounded-none bg-transparent p-0 flex flex-row flex-wrap gap-3"
            indicatorProps={{
              className:
                "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none",
            }}
          >
            {data.map(
              ({ label, value, hide }) =>
                !hide && (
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
                )
            )}
          </TabsHeader>

          <TabsBody>
            {data.map(
              ({ value, content, hide }) =>
                !hide && (
                  <TabPanel key={value} value={value}>
                    {content}
                  </TabPanel>
                )
            )}
          </TabsBody>
        </Tabs>
      )}
    </section>
  );
}
