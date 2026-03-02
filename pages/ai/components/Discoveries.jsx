import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import CircularLoading from "../../../components/CircularLoading";
import { submitRequest } from "../../../utils/submitRequest";
import DiscoveryCard from "./DiscoveryCard";
import FeaturedDiscoveries from "./FeaturedDiscoveries";

export default function Discoveries({ fetchUserInterests, userInterest }) {
  const [items, setItems] = useState([]);
  const [featured, setFeatured] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const [needsInterests, setNeedsInterests] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [nextPage, setNextPage] = useState(null);

  const observer = useRef();

  // -------------------------------------------------
  // Initial Load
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

      onSuccess: (data) => {
        setNeedsInterests(data?.needs_interests || false);

        if (!isLoadMore) {
          setFeatured(data?.featured_discoveries || []);
        }

        if (isLoadMore) {
          setItems((prev) => [...prev, ...(data?.items || [])]);
        } else {
          setItems(data?.items || []);
        }

        setCurrentPage(data?.pagination?.page || 1);
        setNextPage(data?.pagination?.next_page || null);
      },

      onError: () => toast.error("Failed to load discoveries"),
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
    <main className="overflow-y-auto custom-scrollbar min-h-screen relative">
      <div className="flex flex-col max-w-7xl mx-auto pb-24">
        {/* Featured */}
        <FeaturedDiscoveries featured={featured} />

        {/* Cards grid */}
        {items.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 sm:gap-8 mt-8">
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
          <div className="text-center text-sm text-slate-400 mt-12">
            Discoveries on the way.
          </div>
        )}

        {isLoadingMore && (
          <div className="flex justify-center mt-12">
            <CircularLoading size={36} />
          </div>
        )}

        {!nextPage && items.length > 0 && (
          <div className="text-center text-sm text-slate-400 mt-12 pb-20">
            You're all caught up. More tomorrow!
          </div>
        )}
      </div>
    </main>
  );
}
