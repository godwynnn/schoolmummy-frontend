import { Link, useLocation } from "react-router-dom";

function SideMenu({ menuItems }) {
  const { pathname } = useLocation();

  return (
    <ul className="flex flex-col gap-1 p-0 w-max">
      {menuItems?.map((item, index) => {
        // Exact or partial match (you can adjust this logic)
        const isActive =
          pathname.toLowerCase() === item.to.toLowerCase() ||
          pathname.toLowerCase().startsWith(item.to.toLowerCase());
        const Icon = item.icon;

        return (
          <li key={index}>
            <Link
              to={item.to}
              className={`flex flex-row items-center gap-2 w-[200px] rounded-full p-2 px-4 relative transition-all duration-200 
                ${isActive ? "bg-teal-50 font-semibold" : "hover:bg-teal-50"}`}
            >
              {Icon && (
                <Icon
                  size={17}
                  strokeWidth={isActive ? 2.5 : 2}
                  className={isActive ? "text-teal-700" : "text-gray-600"}
                />
              )}
              <span
                className={`text-md ${
                  isActive ? "text-teal-800" : "text-gray-700"
                }`}
              >
                {item.title}
              </span>
              {
                item.to.includes('comingsoon') ? <span className="absolute text-teal-600 bottom-0 font-normal right-4 text-[10px]">coming soon</span> : ''
              }
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default SideMenu;
