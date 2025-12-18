import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CircularLoading from "../../../../components/CircularLoading";
import { submitRequest } from "../../../../utils/submitRequest";
import SubjectPerformanceBarChart from "../../components/SubjectPerformanceBarChart";

export default function AIReview({ data }) {
  const [summary, setSummary] = useState(null);
  console.log(data);
  console.log(summary);

  useEffect(() => {
    if (!data.length) return;

    submitRequest({
      url: "/ai/summarize",
      method: "POST",
      data: { data: data, sender: "teacher" },
      onSuccess: (response) => {
        if (response.data) setSummary(response.data);
      },
      onError: (res) => {
        setSummary("");
        toast.error(res.error || "Failed to generate summary");
      },
    });
  }, [data]);

  if (!summary) return <p>No review available for now.</p>;

  const { comment, metrics } = summary;

  return (
    <div className="layout-content-container flex flex-col w-full flex-1">
      {summary != null ? summary ? (
        <>
          <div className="flex flex-wrap justify-between gap-4 items-center p-4">
            <div className="flex min-w-72 flex-col gap-2">
              <p className="text-[#181112] dark:text-white text-4xl font-black leading-tight">
                AI Student Summary
              </p>
              <p className="text-[#886368] dark:text-gray-400 text-base">
                Automated academic performance overview
              </p>
            </div>

            <button className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white text-sm font-bold h-10">
              Download Summary
            </button>
          </div>

          <div className="p-4">
            <div className="rounded-xl bg-white dark:bg-background-dark/80 border border-black/5 dark:border-white/10 overflow-hidden">
              {/* Title */}
              <div className="p-6 border-b border-black/5 dark:border-white/10">
                <p className="text-xl font-bold text-[#181112] dark:text-white">
                  AI-Generated Performance Summary
                </p>
              </div>

              {/* Comment */}
              <div className="p-6">
                <p className="text-base leading-relaxed text-[#181112] dark:text-gray-300">
                  {comment}
                </p>
              </div>

              {/* Main Content */}
              <div className="p-6">
                {/* LEFT: Bar Chart */}
                <SubjectPerformanceBarChart data={metrics.breakdown} />

                {/* RIGHT: Key Insights */}
                <div className="flex flex-col gap-4 mt-5">
                  <h2 className="text-[22px] font-bold text-[#181112] dark:text-white">
                    Key Insights
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {metrics.derived.map((item) => (
                      <div
                        key={item.title}
                        className="p-4 rounded-lg bg-background-light dark:bg-white/5 border border-black/5 dark:border-white/10"
                      >
                        <p className="text-sm font-medium text-[#886368] dark:text-gray-400">
                          {item.title}
                        </p>
                        <p className="text-primary text-lg font-bold mt-1">
                          {item.insight.value}
                        </p>
                        <p className="text-sm text-[#181112] dark:text-gray-300">
                          {item.insight.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ):
      <p className="text-sm">No AI review for now</p>
      : (
        <CircularLoading />
      )}
    </div>
  );
}
