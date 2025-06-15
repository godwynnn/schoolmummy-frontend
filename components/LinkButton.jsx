import { Link } from "react-router-dom";

function LinkButton({
  text,
  backgroundColor,
  hoverBackgroundColor,
  textColor,
  icon,
  className,
  to,
  replace,
  size,
}) {
  return (
    <Link
      replace={replace}
      to={to}
      className={`inline-block ${className} ${backgroundColor} hover:${hoverBackgroundColor} bg-teal-500 capitalize  hover:bg-teal-400 
    ${textColor} text-white rounded-full ${
        size == "small" ? "text-xs py-2 px-3" : "text-xs md:text-sm py-2 px-5"
      } font-semibold `}
    >
      <span className="capitalize"> {text}</span>{" "}
      {icon && <span className="ml-1">{icon}</span>}
    </Link>
  );
}

export default LinkButton;
