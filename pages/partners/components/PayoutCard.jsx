export default function PayoutCard({ payout }) {
  function StatusBadge({ status }) {
    const map = {
      success: "bg-[#078832]/10 text-[#078832]",
      pending: "bg-orange-400/10 text-orange-600",
    };

    return (
      <span
        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold ${map[status] || "bg-slate-100 text-slate-700"}`}
      >
        {status}
      </span>
    );
  }

  return (
    <div className="group flex items-center justify-between p-5 bg-surface-light hover:bg-gray-200/20 transition-all duration-200 rounded-xl shadow-sm border border-transparent hover:border-primary/20">
      <div className="flex flex-col mt-2 md:mt-0">
        <span className="text-[10px] uppercase tracking-wider text-text-secondary font-bold">
          Amount
        </span>
        <span className="text-lg font-bold text-text-main tracking-tight tabular-nums">
          ₦{Number(payout.amount).toLocaleString()}
        </span>
        <div className="text-sm font-medium text-text-main">
          {payout.reference}
        </div>
      </div>
      <div>
        {/* Status Badge */}
        <div className="flex items-center mt-2 md:mt-0">
          <StatusBadge status={payout.status} />
        </div>
        <div className="text-sm text-text-secondary">
          {new Date(payout.created_at).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </div>{" "}
      </div>
    </div>
  );
}
