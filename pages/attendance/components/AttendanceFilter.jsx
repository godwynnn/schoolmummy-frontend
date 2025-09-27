import React from "react";
import { MenuItem, Select, TextField } from "@mui/material";

function AttendanceFilter({ filterType, setFilterType, customRange, setCustomRange }) {
  return (
    <div className="flex items-center gap-4">
      <Select
        value={filterType}
        onChange={(e) => setFilterType(e.target.value)}
        size="small"
      >
        <MenuItem value="day">Day</MenuItem>
        <MenuItem value="week">Week</MenuItem>
        <MenuItem value="month">Month</MenuItem>
        <MenuItem value="year">Year</MenuItem>
        <MenuItem value="custom">Custom</MenuItem>
      </Select>

      {filterType === "custom" && (
        <div className="flex items-center gap-2">
          <TextField
            type="date"
            size="small"
            value={customRange.from || ""}
            onChange={(e) => setCustomRange({ ...customRange, from: e.target.value })}
          />
          <span>to</span>
          <TextField
            type="date"
            size="small"
            value={customRange.to || ""}
            onChange={(e) => setCustomRange({ ...customRange, to: e.target.value })}
          />
        </div>
      )}
    </div>
  );
}

export default AttendanceFilter;
