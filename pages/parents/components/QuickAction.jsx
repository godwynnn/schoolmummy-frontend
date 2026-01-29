import {
    GraduationCap,
    IdCard,
    Search,
    TrendingUp,
    UserPlus2Icon,
} from "lucide-react";
import { Link } from "react-router-dom";
import AddChild from "./AddChild";

function QuickActionButton({ title, Icon, onClick, href, bgColor, textColor }) {
  const Wrapper = href ? "a" : "button";
  const wrapperProps = href ? { href } : { onClick };

  return (
    <Link
      to={href}
      className="flex flex-col items-center gap-2 quick-action-button cursor-pointer"
    >
      <div
        className={`icon-circle w-16 h-16 flex items-center justify-center rounded-full ${bgColor} shadow-sm`}
      >
        {Icon && <Icon className={`text-3xl ${textColor}`} />}
      </div>
      <span className="text-sm font-semibold text-background-dark/80 dark:text-white/80">
        {title}
      </span>
    </Link>
  );
}

export default function Overview({ user, setModalStatus, setChildren }) {
  const quickActions = [
    {
      title: "Find Tutor",
      href: "/job/teacher/comingsoon",
      Icon: GraduationCap,
      bgColor: "bg-action-purple-light dark:bg-action-purple/10",
      textColor: "text-action-purple",
    },
    {
      title: "View Reports",
      href: "#",
      Icon: TrendingUp,
      bgColor: "bg-action-blue-light dark:bg-action-blue/10",
      textColor: "text-action-blue",
    },
    {
      title: "Find School",
      href: "/parent/schools/find",
      Icon: Search,
      bgColor: "bg-action-green-light dark:bg-action-green/10",
      textColor: "text-action-green",
    },
    {
      title: "ID Card",
      href: "#",
      Icon: IdCard,
      bgColor: "bg-action-teal-light dark:bg-action-teal/10",
      textColor: "text-action-teal",
    },
  ];

  return (
    <div className="p-10 max-sm:p-2 max-w-7xl mx-auto w-full flex flex-col gap-10">
      {/* Header */}
      <div className="flex flex-col gap-6">
        <h2 className="text-2xl font-extrabold text-teal-500 tracking-tight">
          Parent Overview
        </h2>
        <p className="text-slate-500 text-sm">
          Monitor progress and manage educational goals for your kids.
        </p>
      </div>

      {/* Quick Actions Section */}
      <div className="flex items-center gap-12 p-8 mb-8 bg-white dark:bg-white/5 rounded-2xl shadow-sm justify-center md:justify-start flex-wrap">
        {/* Add Child */}
        <QuickActionButton
          title="Add Child"
          Icon={UserPlus2Icon}
          onClick={() =>
            setModalStatus(() => ({
              isOpen: true,
              content: (
                <AddChild
                  setChildren={setChildren}
                  setModalStatus={setModalStatus}
                />
              ),
              title: `Add Child`,
            }))
          }
          bgColor="bg-action-teal-light dark:bg-action-teal/10"
          textColor="text-action-teal"
        />

        {/* Map over other quick actions */}
        {quickActions.map((action, idx) => (
          <QuickActionButton
            key={idx}
            title={action.title}
            Icon={action.Icon}
            href={action.href}
            bgColor={action.bgColor}
            textColor={action.textColor}
          />
        ))}
      </div>
    </div>
  );
}
