import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import NotFound from "../../components/NotFound";
import { submitRequest } from "../../utils/submitRequest";
import DiscoveryCard from "./components/DiscoveryCard";

export default function Discovery() {
  const { did } = useParams();
  const [discovery, setDiscovery] = useState(null);
  const [loading, setLoading] = useState(false);
  const [related, setRelated] = useState(null);

  useEffect(() => {
    fetchDiscovery();
  }, [did]);

  const fetchDiscovery = async () => {
    submitRequest({
      url: `/ai/discovery`,
      method: "GET",
      params: { discovery_id: did },
      setIsLoading: setLoading,
      onSuccess: (res) => {
        setDiscovery(res.data);
        setRelated(res.related);
      },

      onError: (error) => {
        setDiscovery(false);
        setRelated(false);
        toast.error(
          error?.response?.data?.detail || "Failed to load discovery",
        );
      },
    });
  };

  if (discovery == null) return <CircularLoading />;

  if (!discovery) return <NotFound />;

  return (
    <main>
      {/* ================= HERO ================= */}
      <div className="relative w-full h-[60vh] overflow-hidden">
        <img
          src={discovery.image_url}
          alt={discovery.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        <div className="absolute bottom-0 w-full items-center flex h-full ">
          <div className="max-w-4xl mx-auto px-6 text-white">
            <span className="px-3 py-1 bg-indigo-700 text-xs font-bold rounded uppercase ">
              {discovery.interest_key}
            </span>

            <h1 className="text-4xl md:text-6xl font-bold mt-4 italic">
              {discovery.title}
            </h1>

            <p className="text-lg md:text-2xl italic mt-4 opacity-90">
              {discovery.intro}
            </p>
          </div>
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div
          className="text-lg leading-relaxed space-y-6"
          dangerouslySetInnerHTML={{ __html: discovery.content }}
        />

        {/* Source */}
        {discovery.source_url && (
          <div className="mt-10">
            <a
              href={discovery.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold underline"
            >
              View Original Source →
            </a>
          </div>
        )}
      </div>

      {/* ================= RELATED ================= */}
      {related != null ? (
        related?.length > 0 && (
          <section className="bg-gray-50 py-20 border-t">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-3xl font-bold italic mb-10">
                Continue Discovering
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
                {related.map((item) => (
                  <DiscoveryCard item={item} key={item.id} />
                ))}
              </div>
            </div>
          </section>
        )
      ) : (
        <CircularLoading />
      )}
    </main>
  );
}
