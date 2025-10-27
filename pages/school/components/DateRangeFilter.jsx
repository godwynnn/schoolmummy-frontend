// components/DateRangeFilter.jsx

import Input from "../../../components/Input";

export default function DateRangeFilter({ dateRange, setDateRange }) {
  return (
    <div className="flex flex-col md:flex-row gap-3 mb-5">
      <Input
        label="Start Date"
        type="date"
        value={dateRange.start}
        onChange={(value) =>
          setDateRange((prev) => ({ ...prev, start:value}))
        }
      />
      <Input
        label="End Date"
        type="date"
        value={dateRange.end}
        onChange={(value) =>
          setDateRange((prev) => ({ ...prev, end:value}))
        }
      />
    </div>
  );
}
