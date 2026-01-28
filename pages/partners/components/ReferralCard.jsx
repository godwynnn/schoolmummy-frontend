export default function ReferralCard({ r }) {
  function StatusBadge({ status }) {
    const map = {
      active: "bg-green-100 text-green-700",
      inactive: "bg-yellow-100 text-yellow-800",
    };

    return (
      <span
        className={`inline-flex px-2 py-0.5 rounded-full text-xs font-normal ${
          map[status] || "bg-slate-100"
        }`}
      >
        {status}
      </span>
    );
  }

  return (
    <div className="group border-b border-gray-100 flex flex-col  justify-between p-5 bg-surface-light shadow-sm hover:shadow-md hover:border-gray-100/20 transition-all duration-200">
      {/* User Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Plan Badge replacing avatar */}

        <div className="flex flex-col">
          <h3 className="text-text-main :text-white font-bold text-base leading-snug">
            {r.full_name}
          </h3>
          <div className="py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold tracking-wide">
            {r.plan} <StatusBadge status={r.active ? "active" : "inactive"} />
          </div>
        </div>
        <div className="flex items-center gap-6 mt-4 md:mt-0 pl-0 md:pl-0">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-text-secondary :text-gray-500 font-bold">
              Earnings
            </span>
            <span className="text-lg font-bold text-text-main :text-white tracking-tight tabular-nums">
              ₦{r.amount_earned.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
