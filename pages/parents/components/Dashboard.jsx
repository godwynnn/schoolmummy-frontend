import { IdCard, Search, TrendingUp, UserPlus2Icon,GraduationCap, BriefcaseMedicalIcon } from "lucide-react";
import { Link } from "react-router-dom";
import AddChild from "./AddChild";
import ParentCardFront from "./ParentCardFront";

/**
 * QuickActionButton
 * Props:
 * - title: string
 * - Icon: component
 * - to: string (optional)
 * - onClick: function (optional)
 * - color: Tailwind color name (e.g. "sky", "purple", "blue")
 */
function QuickActionButton({ title, Icon, onClick, to, color }) {
  const Wrapper = to ? Link : "button";
  const wrapperProps = to ? { to } : { onClick };

  // Tailwind classes for background with transparency
  const bgBase = `bg-${color}-200`;
  const bgHover = `hover:bg-${color}-100`;
  const iconColor = `text-${color}-600`;

  return (
    <Wrapper
      {...wrapperProps}
      className={`flex flex-col items-center gap-2 cursor-pointer`}
    >
      <div
        className={`md:w-20 md:h-20 w-16 h-16 flex items-center justify-center rounded-full ${bgHover}  ${bgBase}`}
      >
        {Icon && <Icon size={25} className={`${iconColor}`} />}
      </div>
      <span className="text-xs font-medium text-gray-700 ">{title}</span>
    </Wrapper>
  );
}

export default function Dashboard({ user, setModalStatus, setChildren }) {
  const quickActions = [
    {
      title: "Find Tutor",
      to: "/tutors",
      Icon: GraduationCap,
      color: "orange",
    },
    {
      title: "View Reports",
      to: "/parentconsole/children/reports",
      Icon: TrendingUp,
      color: "blue",
    },
    {
      title: "Find School",
      to: "/schools",
      Icon: Search,
      color: "green",
    },
    {
      title: "ID Card",
      Icon: IdCard,
      color: "orange",
      onClick: () =>
        setModalStatus(() => ({
          isOpen: true,
          content: <ParentCardFront user={user} role={"Parent"} />,
          title: `My ID Card`,
        })),
    },
    {
      title: "Create Job",
      to: "/job/parent/create",
      Icon: BriefcaseMedicalIcon,
      color: "green",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto w-full flex flex-col gap-10">
      {/* Header */}
      <div className="flex flex-col gap-6">
        <p className="text-xl font-medium">Dashboard</p>
        <p className="text-slate-500 text-sm">
          Monitor progress and manage educational goals for your children.
        </p>
      </div>

      {/* Quick Actions Section */}
      <div className=" mb-8 bg-white/70 ">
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
            color="sky"
          />

          {/* Other quick actions */}
          {quickActions.map((action, idx) => (
            <QuickActionButton
              key={idx}
              title={action.title}
              Icon={action.Icon}
              to={action.to}
              onClick={action.onClick}
              color={action.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
