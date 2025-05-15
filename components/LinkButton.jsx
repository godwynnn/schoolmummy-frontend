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
        className={`py-2 px-5 ${className} ${backgroundColor} hover:${hoverBackgroundColor} bg-blue-700 capitalize  hover:bg-blue-800 text-xs
    ${textColor} text-white rounded-lg items-center text-xs flex flex-row justify-center font-semibold w-max`}
      >
        <span className="capitalize"> {text}</span> {icon && <span className="ml-2">{icon}</span>}
      </Link>
    </span>
  );
}

export default LinkButton;
