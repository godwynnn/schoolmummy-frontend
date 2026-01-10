import {
    Calendar,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Search,
} from "lucide-react";
import { useEffect, useState } from "react";
import { submitRequest } from "../utils/submitRequest";

export default function Referrals() {
  const [referrals, setReferrals] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ count: 0, page_size: 10 });

  useEffect(() => {
    fetchReferrals();
  }, [page, query]);

  const fetchReferrals = async () => {
    const res = await submitRequest({
      url: `/partners/referrals?page=${page}&search=${query}`,
      method: "GET",
    });

    if (res?.status == "success") {
      setReferrals(res.results);
      setMeta(res.meta);
    }
  };

  console.log(referrals);

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="bg-white border border-[#cee8e8] rounded-xl p-4 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#499c9c]"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or email"
              className="h-11 w-full pl-11 pr-4 rounded-lg bg-[#f0f7f7] text-sm border-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <FilterButton label="Plan: All" />
            <FilterButton label="Status: All" />
            <FilterButton label="Last 30 Days" icon={<Calendar size={16} />} />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#cee8e8] rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-[900px] w-full text-left">
            <thead className="bg-[#f8fcfc] border-b">
              <tr>
                <TableHeader>User</TableHeader>
                <TableHeader>Plan</TableHeader>
                <TableHeader>Status</TableHeader>
                <TableHeader>Joined</TableHeader>
                <TableHeader align="right">Amount Earned</TableHeader>
              </tr>
            </thead>

            <tbody className="divide-y">
              {referrals.map((r) => (
                <tr key={r.id} className="hover:bg-[#f0f7f7] transition-colors">
                  <td className="px-6 py-4">
                  
                        <p className="font-bold text-sm">{r.public_id}</p>
                       
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary/20">
                      {r.plan}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <StatusBadge status={r.status} />
                  </td>

                  <td className="px-6 py-4 text-sm text-[#499c9c]">
                    {new Date(r.created_at).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>

                  <td className="px-6 py-4 text-right font-bold">
                    ₦{r.amount_earned.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between px-6 py-4 border-t bg-[#f8fcfc]">
          <p className="text-sm text-[#499c9c]">
            Showing {(page - 1) * meta.page_size + 1}–
            {Math.min(page * meta.page_size, meta.page_size)} of {meta.count}
          </p>

          <div className="flex gap-2">
            <IconButton
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
            >
              <ChevronLeft size={18} />
            </IconButton>

            <span className="flex items-center px-3 text-sm font-bold">
              {page}
            </span>

            <IconButton
              disabled={page * meta.page_size >= meta.count}
              onClick={() => setPage((p) => p + 1)}
            >
              <ChevronRight size={18} />
            </IconButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Small Components ---------- */

function FilterButton({ label, icon }) {
  return (
    <button className="flex h-11 items-center gap-2 px-4 rounded-lg bg-[#e7f4f4] border border-[#cee8e8] text-sm font-semibold">
      <span>{label}</span>
      {icon || <ChevronDown size={16} />}
    </button>
  );
}

function TableHeader({ children, align }) {
  return (
    <th
      className={`px-6 py-4 text-xs font-bold uppercase ${
        align === "right" ? "text-right" : ""
      }`}
    >
      {children}
    </th>
  );
}

function StatusBadge({ status }) {
  const map = {
    active: "bg-green-100 text-green-700",
    inactive: "bg-yellow-100 text-yellow-800",
    churned: "bg-slate-200 text-slate-700",
    trial: "bg-orange-100 text-orange-700",
  };

  return (
    <span
      className={`inline-flex px-2 py-0.5 rounded-full text-xs font-bold ${
        map[status] || "bg-slate-100"
      }`}
    >
      {status}
    </span>
  );
}

function IconButton({ children, ...props }) {
  return (
    <button
      {...props}
      className="flex size-9 items-center justify-center rounded-lg border border-[#cee8e8] text-[#499c9c] disabled:opacity-40"
    >
      {children}
    </button>
  );
}
