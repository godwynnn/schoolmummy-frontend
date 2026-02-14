import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import CircularLoading from "../../components/CircularLoading";
import NotFound from "../../components/NotFound";
import { submitRequest } from "../../utils/submitRequest";
import DiscoveryCard from "./components/DiscoveryCard";

import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";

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
          </div>
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-5xl mx-auto px-6 ">
        <div className="flex justify-center">
          <p className="text-md  italic mt-4 opacity-90 bg-sky-100 max-w-3xl w-full rounded-lg p-4">
            {discovery.intro}
          </p>
        </div>
        <div className="prose prose-lg max-w-none mt-10">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeSanitize]}
            components={{
              code({ node, inline, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || "");

                return !inline && match ? (
                  <SyntaxHighlighter
                    style={oneDark}
                    language={match[1]}
                    PreTag="div"
                    {...props}
                  >
                    {String(children).replace(/\n$/, "")}
                  </SyntaxHighlighter>
                ) : (
                  <code className="bg-gray-200 px-1 py-0.5 rounded" {...props}>
                    {children}
                  </code>
                );
              },
              h2: ({ children }) => (
                <h2 className="text-3xl font-bold mt-12 mb-4">{children}</h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-2xl font-semibold mt-8 mb-3">{children}</h3>
              ),
              p: ({ children }) => (
                <p className="leading-relaxed text-gray-800 mb-6">{children}</p>
              ),
              ul: ({ children }) => (
                <ul className="list-disc ml-6 mb-6 space-y-2">{children}</ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal ml-6 mb-6 space-y-2">{children}</ol>
              ),
            }}
          >
            {discovery.content}
          </ReactMarkdown>
        </div>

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
