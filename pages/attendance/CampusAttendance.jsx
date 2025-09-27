import React, { useEffect, useState } from "react";
import { Tabs, Tab, Box } from "@mui/material";
import AttendanceFilter from "./components/AttendanceFilter";
import DownloadButton from "./components/DownloadButton";
import AttendanceDoc from "./components/AttendanceDoc";
import { PDFViewer } from "@react-pdf/renderer";
import { submitRequest } from "../../utils/submitRequest";

function TeacherAttendance() {
  const [tab, setTab] = useState("records");
  const [records, setRecords] = useState([]);
  const [filterType, setFilterType] = useState("day");
  const [customRange, setCustomRange] = useState({ from: null, to: null });

  useEffect(() => {
    fetchAttendance();
  }, [filterType, customRange]);

  const schoolId = params.sid;
  const campusId = params.cid;

  // Fetch attendance
  const fetchAttendance = async () => {
    setLoading(true);
    const response = await submitRequest({
      url: "/attendance/campus-attendance",
      method: "GET",
      data: { campus_id:campusId,school_id:schoolId, filter: filterType, ...customRange },
    });
    if (response?.attendance) {
      setRecords(response.attendance);
    }
    setLoading(false);
  };

  return (
    <Box className="p-4">
      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        textColor="primary"
        indicatorColor="primary"
      >
        <Tab value="records" label="Records" />
        <Tab value="settings" label="Settings" />
      </Tabs>

      {/* Records Tab */}
      {tab === "records" && (
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <AttendanceFilter
              filterType={filterType}
              setFilterType={setFilterType}
              customRange={customRange}
              setCustomRange={setCustomRange}
            />
            <DownloadButton records={records} />
          </div>

          {/* Live Preview */}
          <div className="h-[600px] border rounded-md overflow-hidden">
            <PDFViewer width="100%" height="100%">
              <AttendanceDoc records={records} />
            </PDFViewer>
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {tab === "settings" && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold">Settings</h2>
          <p className="text-gray-600">Settings content goes here…</p>
        </div>
      )}
    </Box>
  );
}

export default TeacherAttendance;
