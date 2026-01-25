import { School, Users } from "lucide-react";
import { Link } from "react-router-dom";

const cards = [
  {
    Icon: School,
    title: "Schools",
    description:
      "Manage single or multiple branch schools from a central dashboard with unified reporting, admissions, attendance and standardized controls with powerful administrative tools tailored for efficiency.",
    link: "Admin Features",
    href: "/sms",
  },
  {
    Icon: Users,
    title: "Parents",
    description:
      "Stay informed with real-time updates on your child's progress, attendance, and school announcements.",
    link: "Parent Portal",
    href: "/parentconsole",
  },
  //   {
  //     Icon: Building,
  //     title: "Organizations",
  //     description:
  //       "Manage multiple branch schools from a central dashboard with unified reporting and standardized controls.",
  //     link: "Enterprise Solutions",
  //   },
];

export default function WhoUsesSection() {
  return (
    <section className="py-20 bg-white dark:bg-slate-900" id="solutions">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Built for the entire ecosystem
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            SchoolMummy connects every stakeholder in the education process,
            creating a seamless flow of information.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((c, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-2xl bg-background-light dark:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-700 flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                <c.Icon className="text-slate-900 dark:text-white" size={20} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                {c.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                {c.description}
              </p>
              <Link
                className="text-sm font-semibold text-slate-900 dark:text-white border-b border-primary/50 hover:border-primary transition-colors inline-block pb-0.5"
                to={c.href}
              >
                {c.link}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
