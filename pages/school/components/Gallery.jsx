import { ENDPOINT } from "../../../utils/env";

export default function Gallery({ gallery }) {
  if (!gallery.length) return null;

  return (
    <section id="gallery" className="py-24">
      <div className="max-w-[1200px] mx-auto px-6 space-y-12">
        <h2 className="text-4xl font-extrabold">Gallery</h2>

        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {gallery.map((img) => (
            <img
              key={img.id}
              src={ENDPOINT+ img.file}
              alt={img.alt_text || ""}
              className="rounded-2xl w-full"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
