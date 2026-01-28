import { useCallback, useEffect, useRef, useState } from "react";
import CircularLoading from "../../components/CircularLoading";
import { submitRequest } from "../../utils/submitRequest";
import ReferralCard from "./components/ReferralCard";

export default function Referrals() {
  const [referrals, setReferrals] = useState([]);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ count: 0, page_size: 10 });
  const [loading, setLoading] = useState(false);

  const observer = useRef();

  useEffect(() => {
    fetchReferrals(page);
  }, [page]);

  const fetchReferrals = async (pageNumber) => {
    setLoading(true);
    try {
      const res = await submitRequest({
        url: `/partners/referrals?page=${pageNumber}`,
        method: "GET",
      });

      if (res?.status === "success") {
        setReferrals((prev) => {
          // Avoid duplicates
          const newItems = res.results.filter(
            (r) => !prev.some((p) => p.id === r.id),
          );
          return [...prev, ...newItems];
        });
        setMeta(res.meta);
      }
    } catch (error) {
      console.error("Failed to fetch referrals:", error);
    } finally {
      setLoading(false);
    }
  };

  // Infinite scroll: observe last element
  const lastReferralRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && referrals.length < meta.count) {
          setPage((prev) => prev + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, referrals.length, meta.count],
  );

  return (
    <div className="space-y-4">
      <div className="bg-white overflow-hidden space-y-3">
        {referrals.map((r, idx) => {
          // Wrap the last card in a div for intersection observer
          if (idx === referrals.length - 1) {
            return (
              <div key={r.id} ref={lastReferralRef} className="animate-fadeIn">
                <ReferralCard r={r} />
              </div>
            );
          }
          return (
            <div key={r.id} className="animate-fadeIn">
              <ReferralCard r={r} />
            </div>
          );
        })}

        {loading && (
          <div className="flex justify-center py-4">
            <CircularLoading />
          </div>
        )}

        {referrals.length === 0 && !loading && (
          <p className="text-center text-gray-500 py-8">No referrals found.</p>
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
