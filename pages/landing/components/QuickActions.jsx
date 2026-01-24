import { Baby, Bolt, GraduationCap, School, UserStar } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

export default function QuickActions() {
  const actions = [
    { icon: <School size={20} />, label: "Manage Schools", href: "/sms" },
    {
      icon: <GraduationCap size={20} />,
      label: "Student Area",
      href: "/student-area",
    },
    {
      icon: <UserStar size={20} />,
      label: "Teacher Workspace",
      href: "/teacher-workspace",
    },
    {
      icon: <Baby size={20} />,
      label: "Parent Console",
      href: "/parent",
    },
  ];

  return (
    <section className="bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between py-3 gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            <Bolt size={16} className="text-primary" /> Quick Links
          </div>
          <div className="md:flex grid grid-cols-2 md:flex-row flex-col items-center gap-2 w-full sm:w-auto no-scrollbar pb-1 sm:pb-0">
            {actions.map((a, idx) => (
              <React.Fragment key={idx}>
                {/* {idx !== 0 && (
                  <div className="w-px h-6 bg-slate-200 dark:bg-slate-700"></div>
                )} */}
                <Link
                  to={a.href}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap group"
                >
                  <span className="text-slate-400 group-hover:text-primary transition-colors">
                    {a.icon}
                  </span>
                  <span className="text-sm font-medium">{a.label}</span>
                </Link>
              </React.Fragment>
            ))}
          </div>
          {/* <button className="hidden lg:flex items-center gap-2 px-4 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-md text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            <Settings size={18} /> Settings
          </button> */}
        </div>
      </div>
    </section>
  );
}
