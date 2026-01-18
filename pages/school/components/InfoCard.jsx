export default function InfoCard({ title, text }) {
  if (!text) return null;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="mb-2 text-sm font-semibold text-[var(--secondary)]">
        {title}
      </h3>

      <p className="text-sm leading-relaxed text-gray-600 whitespace-pre-line">
        {text}
      </p>
    </div>
  );
}
