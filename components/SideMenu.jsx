import { Link, useLocation } from "react-router-dom";

function SideMenu({ menuItems }) {
  const { pathname } = useLocation();

  const pathSegments = pathname
    .split("/")
    .filter(Boolean)
    .map((s) => s.toLowerCase());

  return (
    <ul className="flex flex-col p-0 w-full">
      {menuItems?.map((item, index) => {
        const itemSegments = (item.to || "")
          .split("/")
          .filter(Boolean)
          .map((s) => s.toLowerCase());

        // Root item
        if (item.to === "/") {
          const isActiveRoot = pathname === "/";
          return (
            <li key={index} className="w-full">
              <Link
                to={item.to}
                className={`  flex flex-1 gap-6 items-center p-2 px-4 border-l-4 w-full h-11 font-normal
                      cursor-pointer ${
                        isActiveRoot
                          ? "bg-teal-50  text-teal-800 border-l-teal-600"
                          : " text-gray-500 hover:bg-gray-100 border-transparent"
                      }`}
              >
                {item.icon && (
                  <item.icon
                    size={20}
                    strokeWidth={isActiveRoot ? 1.5 : 1.5}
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
          pathSegmentToCompare && pathSegmentToCompare.startsWith(base);

        const isActive =
          parentMatches &&
          pathSegments.length > itemParent.length && // 🔥 prevents /business from matching
          lastMatches;

        const Icon = item.icon;

        return (
          <li key={index} className="w-full">
            <Link
              to={item.to}
              className={`  flex flex-1 gap-6 items-center font-normal p-2 px-4 border-l-4 w-full h-11
                      cursor-pointer ${
                        isActive
                          ? "bg-teal-50 text-teal-800 border-l-teal-600"
                          : " text-gray-500 hover:bg-gray-100 border-transparent"
                      }`}
            >
              {Icon && (
                <Icon
                  size={20}
                  strokeWidth={isActive ? 1.5 : 1.5}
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
