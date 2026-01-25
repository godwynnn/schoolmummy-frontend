import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Filter,
  MoreHorizontal,
  Search,
} from "lucide-react";
import { useEffect, useState } from "react";
import CircularLoading from "../../components/CircularLoading";
import { submitRequest } from "../../utils/submitRequest";

export default function Commissions() {
  const [commissions, setCommissions] = useState(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ total: 0, page_size: 10 });

  useEffect(() => {
    fetchCommissions();
  }, [page, query]);

  const fetchCommissions = async () => {
    const res = await submitRequest({
      url: `/partners/commissions?page=${page}&search=${query}`,
      method: "GET",
    });

    if (res?.success) {
      setCommissions(res.results);
      setMeta(res.meta);
    }
  };

  return (
    <div className="space">
      {/* Search & Filters */}
      <div className="flex flex-wrap gap-2 justify-between">
        <p className="text-2xl font-semibold">My Commissions</p>
      </div>
      {commissions != null ? (
        commissions.length ? (
          <>
            <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-xl border border-[#e7f4f4] shadow-sm">
              <div className="flex-1 relative">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#499c9c]"
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by description or user name..."
                  className="w-full h-11 pl-12 pr-4 rounded-lg bg-[#f8fcfc] text-sm border-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex gap-2 flex-wrap">
                <ActionButton icon={<Filter size={16} />} label="Filter" />
                <ActionButton
                  icon={<Calendar size={16} />}
                  label="Last 30 Days"
                />
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-[#e7f4f4] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-[1000px] w-full text-left">
                  <thead className="bg-[#f8fcfc] text-xs font-bold uppercase tracking-wider text-[#499c9c] border-b">
                    <tr>
                      <TH>Date</TH>
                      <TH>Description</TH>
                      <TH>User</TH>
                      <TH>Amount</TH>
                      <TH>Status</TH>
                      <TH align="right">Actions</TH>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#e7f4f4]">
                    {commissions.map((c) => (
                      <tr
                        key={c.id}
                        className="hover:bg-[#f8fcfc] transition-colors"
                      >
                        <td className="px-6 py-5 text-sm">{c.date}</td>
                        <td className="px-6 py-5 text-sm font-medium">
                          {c.description}
                        </td>
                        <td className="px-6 py-5 text-sm text-[#499c9c]">
                          {c.user}
                        </td>
                        <td className="px-6 py-5 text-sm font-bold text-primary">
                          ₦{c.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-5">
                          <StatusBadge status={c.status} />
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
              <div className="px-6 py-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between border-t bg-[#f8fcfc]">
                <p className="text-sm text-[#499c9c]">
                  Showing {(page - 1) * meta.page_size + 1}–
                  {Math.min(page * meta.page_size, meta.total)} of {meta.total}
                </p>

                <div className="flex gap-2">
                  <PageButton
                    disabled={page === 1}
                    onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  >
                    <ChevronLeft size={16} />
                  </PageButton>

                  <span className="flex items-center px-3 text-sm font-bold">
                    {page}
                  </span>

                  <PageButton
                    disabled={page * meta.page_size >= meta.total}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    <ChevronRight size={16} />
                  </PageButton>
                </div>
              </div>
            </div>
          </>
        ) : (
          <p>No commissions to show</p>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

/* ---------- Components ---------- */

function TH({ children, align }) {
  return (
    <th
      className={`px-6 py-4 border-b ${align === "right" ? "text-right" : ""}`}
    >
      {children}
    </th>
  );
}

function ActionButton({ icon, label }) {
  return (
    <button className="flex items-center gap-2 px-4 h-11 rounded-lg bg-[#f8fcfc] border border-[#e7f4f4] text-sm font-medium">
      {icon}
      {label}
    </button>
  );
}

function StatusBadge({ status }) {
  const styles = {
    completed: "bg-green-100 text-green-700",
    pending: "bg-orange-100 text-orange-700",
    cancelled: "bg-red-100 text-red-600",
  };

  return (
    <span
      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold ${
        styles[status] || "bg-slate-100 text-slate-700"
      }`}
    >
      {status}
    </span>
  );
}

function PageButton({ children, ...props }) {
  return (
    <button
      {...props}
      className="flex size-9 items-center justify-center rounded-lg border border-[#e7f4f4] text-[#499c9c] disabled:opacity-40"
    >
      {children}
    </button>
  );
}
