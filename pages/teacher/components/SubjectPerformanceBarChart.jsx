import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

export default function SubjectPerformanceBarChart({ data }) {

    console.log(data)
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-[22px] font-bold text-[#181112] dark:text-white">
        Subject Performance
      </h2>
  <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 20, left: 0, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          
          <XAxis
            dataKey="subject"
            tick={{ fontSize: 12 }}
          />

          <YAxis
            domain={[0, 100]}
            tickFormatter={(v) => `${v}%`}
          />

          <Tooltip
            formatter={(value) => `${value}%`}
          />

          <Bar
            dataKey="value"
            radius={[6, 6, 0, 0]}
            fill="currentColor"
            className="text-primary"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
    </div>
  );
}
