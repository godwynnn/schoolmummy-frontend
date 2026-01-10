import {
    Calendar,
    Download,
    Filter,
    MoreHorizontal,
    Search,
} from "lucide-react";
import { useEffect, useState } from "react";
import { submitRequest } from "../utils/submitRequest";

export default function Payouts() {
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);

  const pageSize = 10;

  const fetchPayouts = async () => {
    setLoading(true);
    try {
      const response = await submitRequest({
        url: `/partners/payouts?page=${page}`,
        method: "GET",
      });

      setPayouts(response.results || []);
      setCount(response.count || 0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayouts();
  }, [page]);

  /* ---------------- CSV EXPORT ---------------- */
  const exportToCSV = () => {
    if (!payouts.length) return;

    const headers = [
      "Payout Date",
      "Reference",
      "Amount",
      "Status",
    ];

    const rows = payouts.map((p) => [
      new Date(p.created_at).toLocaleDateString(),
      p.reference,
      p.amount,
      p.status,
    ]);

    let csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows]
        .map((e) => e.join(","))
        .join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "payouts.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const totalPages = Math.ceil(count / pageSize);

  return (
    <div className="space-y-6">
      {/* Search + Actions */}
      <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-xl border border-[#e7f4f4]">
        <div className="flex-1 relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#499c9c]"
          />
          <input
            type="text"
            placeholder="Search by payout reference..."
            className="w-full pl-12 pr-4 py-3 rounded-lg border border-[#e7f4f4] text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="flex items-center gap-2 px-4 py-3 rounded-lg bg-white border border-[#e7f4f4] text-sm font-medium">
            <Filter size={16} />
            Filter
          </button>

          <button className="flex items-center gap-2 px-4 py-3 rounded-lg bg-white border border-[#e7f4f4] text-sm font-medium">
            <Calendar size={16} />
            Last 30 Days
          </button>

          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-3 rounded-lg bg-primary text-white text-sm font-semibold"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-[#e7f4f4] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#f8fcfc] text-[#499c9c] text-xs font-bold uppercase">
                <th className="px-6 py-4 border-b border-[#e7f4f4]">
                  Payout Date
                </th>
                <th className="px-6 py-4 border-b border-[#e7f4f4]">
                  Reference
                </th>
                <th className="px-6 py-4 border-b border-[#e7f4f4]">
                  Amount
                </th>
                <th className="px-6 py-4 border-b border-[#e7f4f4]">
                  Status
                </th>
                <th className="px-6 py-4 border-b border-[#e7f4f4] text-right">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#e7f4f4]">
              {!loading && payouts.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-sm text-[#499c9c]"
                  >
                    No payouts found
                  </td>
                </tr>
              )}

              {payouts.map((payout) => (
                <tr
                  key={payout.id}
                  className="hover:bg-[#f8fcfc] transition-colors"
                >
                  <td className="px-6 py-5 text-sm">
                    {new Date(
                      payout.created_at
                    ).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-5 text-sm font-medium">
                    {payout.reference}
                  </td>
                  <td className="px-6 py-5 text-sm font-bold text-[#499c9c]">
                    ₦{Number(payout.amount).toLocaleString()}
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        payout.status === "paid"
                          ? "bg-[#078832]/10 text-[#078832]"
                          : "bg-orange-400/10 text-orange-600"
                      }`}
                    >
                      {payout.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="text-[#499c9c] hover:text-primary">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 flex flex-col md:flex-row gap-4 md:items-center md:justify-between border-t border-[#e7f4f4] bg-[#f8fcfc]">
          <div className="text-sm text-[#499c9c]">
            Showing{" "}
            <span className="font-bold text-[#0d1c1c]">
              {(page - 1) * pageSize + 1}
            </span>{" "}
            to{" "}
            <span className="font-bold text-[#0d1c1c]">
              {Math.min(page * pageSize, count)}
            </span>{" "}
            of{" "}
            <span className="font-bold text-[#0d1c1c]">
              {count}
            </span>{" "}
            payouts
          </div>

          <div className="flex gap-1">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1.5 rounded bg-white border border-[#e7f4f4] text-sm disabled:opacity-50"
            >
              Previous
            </button>

            <button className="px-3 py-1.5 rounded bg-primary text-white text-sm font-bold">
              {page}
            </button>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1.5 rounded bg-white border border-[#e7f4f4] text-sm disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
