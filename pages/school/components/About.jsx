import ContactCard from "./ContactCard";
import InfoCard from "./InfoCard";

export default function About({ branding, school }) {
  return (
    <section id="about" className="py-24 ">
      <div className="max-w-[1200px] mx-auto px-6 grid lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-12">
          <h2 className="text-4xl font-bold text-[var(--primary)]">About us</h2>

          <p className="text-gray-600 text-lg">
            {branding?.about_us}
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <InfoCard title="Our Mission" text={branding?.mission} />
            <InfoCard title="Our Vision" text={branding?.vision} />
          </div>
        </div>

        <ContactCard school={school} />
      </div>
    </section>
  );
}
