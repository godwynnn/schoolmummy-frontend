import { ENDPOINT } from "../../../utils/env";

export default function Facilities({ facilities }) {
  if (!facilities.length) return null;

  return (
    <section id="facilities" className="py-24 bg-gray-200 px-10">
      <div className="max-w-[1200px] mx-auto px-6 space-y-12 bg-white py-10 rounded-2xl">
        <h2 className="text-4xl font-extrabold text-center">
          Our Facilities
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl overflow-hidden bg-gray-200 aspect-square"
              style={{
                backgroundImage: `url(${ENDPOINT+item.file})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
