import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

export default function SubjectPerformanceBarChart({ data, pdfMode = false }) {
  console.log(data);

  // Set fixed dimensions for PDF mode
  const chartWidth = pdfMode ? 600 : "100%";
  const chartHeight = pdfMode ? 400 : "100%";

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-[22px] font-bold text-[#181112] dark:text-white">
        Subject Performance
      </h2>
      <div
        className={pdfMode ? "" : "h-[280px] w-full"}
        style={pdfMode ? { width: chartWidth, height: chartHeight } : {}}
      >
        <ResponsiveContainer width={chartWidth} height={chartHeight}>
          <BarChart
            data={data}
            margin={{ top: 20, right: 20, left: 0, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="key" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
            <Tooltip formatter={(value) => `${value}%`} />
            <Bar isAnimationActive={!pdfMode} dataKey="value" radius={[6, 6, 0, 0]} fill="currentColor" className="text-primary" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
