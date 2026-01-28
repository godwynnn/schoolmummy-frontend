import { useCallback, useEffect, useRef, useState } from "react";
import CircularLoading from "../../components/CircularLoading";
import { submitRequest } from "../../utils/submitRequest";
import PayoutCard from "./components/PayoutCard";

export default function Payouts() {
  const [payouts, setPayouts] = useState([]);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ total: 0, page_size: 10 });
  const [loading, setLoading] = useState(false);

  const observer = useRef();

  useEffect(() => {
    fetchPayouts(page);
  }, [page]);

  const fetchPayouts = async (pageNumber) => {
    setLoading(true);
    try {
      const res = await submitRequest({
        url: `/partners/payouts?page=${pageNumber}`,
        method: "GET",
      });

      if (res) {
        setPayouts((prev) => {
          const newItems = res.results.filter(
            (p) => !prev.some((prevP) => prevP.id === p.id),
          );
          return [...prev, ...newItems];
        });
        setMeta({ total: res.count, page_size: res.page_size });
      }
    } catch (err) {
      console.error("Failed to fetch payouts:", err);
    } finally {
      setLoading(false);
    }
  };

  // IntersectionObserver for infinite scroll
  const lastPayoutRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && payouts.length < meta.total) {
          setPage((prev) => prev + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, payouts.length, meta.total],
  );

  /* ---------------- CSV EXPORT ---------------- */
  const exportToCSV = () => {
    if (!payouts.length) return;

    const headers = ["Payout Date", "Reference", "Amount", "Status"];
    const rows = payouts.map((p) => [
      new Date(p.created_at).toLocaleDateString(),
      p.reference,
      p.amount,
      p.status,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((r) => r.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "payouts.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">My Payouts</h2>
      </div>

      {/* Payout List */}
      <div className="space-y-3">
        {payouts.map((p, idx) => {
          if (idx === payouts.length - 1) {
            return (
              <div key={p.id} ref={lastPayoutRef} className="animate-fadeIn">
                <PayoutCard payout={p} />
              </div>
            );
          }
          return (
            <div key={p.id} className="animate-fadeIn">
              <PayoutCard payout={p} />
            </div>
          );
        })}

        {loading && (
          <div className="flex justify-center py-4">
            <CircularLoading />
          </div>
        )}

        {!loading && payouts.length === 0 && (
          <p className="text-center text-gray-500 py-8">No payouts found.</p>
        )}
      </div>

      {/* Fade-in animation */}
      <style jsx>{`
        .animate-fadeIn {
          opacity: 0;
          animation: fadeIn 0.5s forwards;
        }
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
