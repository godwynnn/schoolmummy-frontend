import {
  GraduationCap,
  IdCard,
  Search,
  TrendingUp,
  UserPlus2Icon,
} from "lucide-react";
import { Link } from "react-router-dom";
import AddChild from "./AddChild";

/**
 * QuickActionButton
 * Props:
 * - title: string
 * - Icon: component
 * - to: string (optional)
 * - onClick: function (optional)
 * - color: Tailwind color name (e.g. "teal", "purple", "blue")
 */
function QuickActionButton({ title, Icon, onClick, to, color }) {
  const Wrapper = to ? Link : "button";
  const wrapperProps = to ? { to } : { onClick };

  // Tailwind classes for background with transparency
  const bgBase = `bg-${color}-100/70`;
  const bgHover = `hover:bg-${color}-100/90`;
  const iconColor = `text-${color}-600`;

  return (
    <Wrapper
      {...wrapperProps}
      className={`flex flex-col items-center gap-2 cursor-pointer`}
    >
      <div
        className={`md:w-20 md:h-20 w-16 h-16 flex items-center justify-center rounded-full ${bgBase} ${bgHover} transition-colors duration-200`}
      >
        {Icon && <Icon size={25} className={`${iconColor}`} />}
      </div>
      <span className="text-xs font-medium text-gray-700 dark:text-gray-200">
        {title}
      </span>
    </Wrapper>
  );
}

export default function Overview({ user, setModalStatus, setChildren }) {
  const quickActions = [
    {
      title: "Find Tutor",
      to: "/job/teacher/comingsoon",
      Icon: GraduationCap,
      color: "purple",
    },
    { title: "View Reports", to: "/parent/children/reports", Icon: TrendingUp, color: "blue" },
    {
      title: "Find School",
      to: "/parent/schools/find",
      Icon: Search,
      color: "green",
    },
    { title: "ID Card", to: "#", Icon: IdCard, color: "teal" },
  ];

  return (
    <div className="max-sm:p-2 max-w-7xl mx-auto w-full flex flex-col gap-10">
      {/* Header */}
      <div className="flex flex-col gap-6">
        <p className="text-xl font-medium">Parent Overview</p>
        <p className="text-slate-500 text-sm">
          Monitor progress and manage educational goals for your kids.
        </p>
      </div>

      {/* Quick Actions Section */}
      <div className="p-8 mb-8 bg-white/70 dark:bg-white/5 rounded-2xl shadow-sm">
        <p className="font-medium mb-5">Quick Actions</p>
        <div className="grid grid-cols-3 md:flex md:flex-wrap md:items-center gap-12 justify-evenly md:justify-start">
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
            color="teal"
          />

          {/* Other quick actions */}
          {quickActions.map((action, idx) => (
            <QuickActionButton
              key={idx}
              title={action.title}
              Icon={action.Icon}
              to={action.to}
              color={action.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
