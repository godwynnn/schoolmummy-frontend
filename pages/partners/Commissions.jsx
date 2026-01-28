import { useCallback, useEffect, useRef, useState } from "react";
import CircularLoading from "../../components/CircularLoading";
import { submitRequest } from "../../utils/submitRequest";
import CommissionCard from "./components/CommissionCard";

export default function Commissions() {
  const [commissions, setCommissions] = useState([]);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ total: 0, page_size: 10 });
  const [loading, setLoading] = useState(false);

  const observer = useRef();

  useEffect(() => {
    fetchCommissions(page);
  }, [page]);

  const fetchCommissions = (pageNumber) => {
    setLoading(true);
    submitRequest({
      url: `/partners/commissions?page=${pageNumber}`,
      method: "GET",
      onSuccess: (res) => {
        setCommissions((prev) => {
          // Avoid duplicates
          const newItems = res.results.filter(
            (c) => !prev.some((p) => p.id === c.id),
          );
          return [...prev, ...newItems];
        });
        setMeta({
          total: res.count,
          page_size: res.page_size,
        });
        setLoading(false);
      },
      onError: (err) => {
        console.error("Failed to fetch commissions:", err);
        setLoading(false);
      },
    });
  };

  // IntersectionObserver for infinite scroll
  const lastCommissionRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && commissions.length < meta.total) {
          setPage((prev) => prev + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, commissions.length, meta.total],
  );

  return (
    <div className="space-y-4">
      <p className="text-xl font-semibold">My Commissions</p>

      <div className="bg-white overflow-hidden flex flex-col mt-4">
        {commissions.length > 0
          ? commissions.map((c, idx) => {
              // Attach ref to last item
              if (idx === commissions.length - 1) {
                return (
                  <div
                    key={c.id}
                    ref={lastCommissionRef}
                    className="animate-fadeIn"
                  >
                    <CommissionCard c={c} />
                  </div>
                );
              }
              return (
                <div key={c.id} className="animate-fadeIn">
                  <CommissionCard c={c} />
                </div>
              );
            })
          : !loading && (
              <p className="text-center text-gray-500 py-8">
                No commissions to show.
              </p>
            )}

        {loading && (
          <div className="flex justify-center py-4">
            <CircularLoading />
          </div>
        )}
      </div>

      {/* Fade-in animation styles */}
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
