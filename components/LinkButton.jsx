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
}) {
  
  return (
    <span className="inline-block">
      <Link
      replace={replace}
        to={to}
        className={`py-2 px-5 ${className} ${backgroundColor} hover:${hoverBackgroundColor} bg-blue-700 capitalize  hover:bg-blue-800 text-xs sm:text-sm
    ${textColor} text-white rounded-lg items-center flex flex-row justify-center font-semibold w-max`}
      >
        <span> {text}</span> {icon && <span className="ml-2">{icon}</span>}
      </Link>
    </span>
  );
}

export default LinkButton;
