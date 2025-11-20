import { Link, useLocation } from "react-router-dom";

function SideMenu({ menuItems }) {
  const { pathname } = useLocation();

  const pathSegments = pathname
    .split("/")
    .filter(Boolean)
    .map(s => s.toLowerCase());

  return (
    <ul className="flex flex-col gap-1 p-0 w-max">
      {menuItems?.map((item, index) => {
        const itemSegments = (item.to || "")
          .split("/")
          .filter(Boolean)
          .map(s => s.toLowerCase());

        // Root item
        if (item.to === "/") {
          const isActiveRoot = pathname === "/";
          return (
            <li key={index}>
              <Link
                to={item.to}
                className={`flex flex-row items-center gap-2 w-[200px] rounded-lg p-1 px-4 relative transition-all duration-200 ${
                  isActiveRoot ? "bg-teal-50 font-semibold" : "hover:bg-teal-50"
                }`}
              >
                {item.icon && (
                  <item.icon
                    size={17}
                    strokeWidth={isActiveRoot ? 2.5 : 2}
                    className={isActiveRoot ? "text-teal-700" : "text-black"}
                  />
                )}
                <span
                  className={`text-md ${
                    isActiveRoot ? "text-teal-800" : "text-black"
                  }`}
                >
                  {item.title}
                </span>
              </Link>
            </li>
          );
        }

        const itemParent = itemSegments.slice(0, -1);
        const itemLast = itemSegments[itemSegments.length - 1] || "";

        const pathParentSlice = pathSegments.slice(0, itemParent.length);
        const parentMatches =
          itemParent.join("/") === pathParentSlice.join("/");

        const compareIndex = itemParent.length;
        const pathSegmentToCompare = pathSegments[compareIndex] || "";

        const base = itemLast.replace(/s$/, "");
        const lastMatches =
          pathSegmentToCompare &&
          pathSegmentToCompare.startsWith(base);

        const isActive =
          parentMatches &&
          pathSegments.length > itemParent.length && // 🔥 prevents /business from matching
          lastMatches;

        const Icon = item.icon;

        return (
          <li key={index}>
            <Link
              to={item.to}
              className={`flex flex-row items-center gap-2 w-[200px] rounded-lg p-1 px-4 relative transition-all duration-200 ${
                isActive ? "bg-teal-50 font-semibold" : "hover:bg-teal-50"
              }`}
            >
              {Icon && (
                <Icon
                  size={17}
                  strokeWidth={isActive ? 2.5 : 2}
                  className={isActive ? "text-teal-700" : "text-black"}
                />
              )}
              <span
                className={`text-md ${
                  isActive ? "text-teal-800" : "text-black"
                }`}
              >
                {item.title}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default SideMenu;
