import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import CircularLoading from "../../../components/CircularLoading";
import { submitRequest } from "../../../utils/submitRequest";
import DiscoveryCard from "./DiscoveryCard";

export default function Discoveries({ fetchUserInterests, userInterest }) {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const [needsInterests, setNeedsInterests] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [nextPage, setNextPage] = useState(null);

  const observer = useRef();

  // -------------------------------------------------
  // Initial Load / Refresh when interests change
  // -------------------------------------------------
  useEffect(() => {
    setItems([]);
    setCurrentPage(1);
    fetchDiscoveries(1);
  }, [userInterest]);

  const fetchDiscoveries = async (page = 1, isLoadMore = false) => {
    submitRequest({
      url: `/ai/discoveries?page=${page}`,
      method: "GET",

      setIsLoading: isLoadMore ? undefined : setIsLoading,
      setIsLoadingMore: isLoadMore ? setIsLoadingMore : undefined,

      onSuccess: (response) => {
        const data = response;

        setNeedsInterests(data?.needs_interests || false);

        if (isLoadMore) {
          setItems((prev) => [...prev, ...(data?.items || [])]);
        } else {
          setItems(data?.items || []);
        }

        setCurrentPage(data?.pagination?.page || 1);
        setNextPage(data?.pagination?.next_page || null);
      },

      onError: () => {
        toast.error("Failed to load discoveries");
      },
    });
  };

  // -------------------------------------------------
  // Infinite Scroll
  // -------------------------------------------------
  const lastItemRef = useCallback(
    (node) => {
      if (isLoadingMore) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && nextPage) {
          fetchDiscoveries(nextPage, true);
        }
      });

      if (node) observer.current.observe(node);
    },
    [isLoadingMore, nextPage],
  );

  if (isLoading) return <CircularLoading />;

  return (
    <main className="flex-1 flex flex-col overflow-y-auto custom-scrollbar min-h-screen pt-10">
      {/* Interest Warning */}
      {needsInterests && (
        <div className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700">
          Add your interests to get better personalized discoveries.
        </div>
      )}

      {/* Cards */}
      {items.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
          {items.map((item, index) => {
            if (index === items.length - 1) {
              return (
                <div ref={lastItemRef} key={item.id}>
                  <DiscoveryCard item={item} />
                </div>
              );
            }

            return <DiscoveryCard key={item.id} item={item} />;
          })}
        </div>
      ) : (
        <div className="text-center text-sm text-slate-400 mt-10">
          Discoveries on the way.
        </div>
      )}

      {/* Loading More Indicator */}
      {isLoadingMore && (
        <div className="flex justify-center mt-10">
          <CircularLoading size={30} />
        </div>
      )}

      {/* End of List */}
      {!nextPage && items.length > 0 && (
        <div className="text-center text-sm text-slate-400 mt-10">
          You're all caught up. There will be more tomorrow
        </div>
      )}
    </main>
  );
}
