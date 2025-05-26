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
    <div className={`${className} inline-block`}>
      <Link
      replace={replace}
        to={to}
        className={`py-2 px-5 ${className} ${backgroundColor} hover:${hoverBackgroundColor} bg-blue-500 capitalize  hover:bg-blue-600 
    ${textColor} text-white rounded-full items-center text-sm flex flex-row justify-center font-semibold w-max`}
      >
        <span className="capitalize"> {text}</span> {icon && <span className="ml-2">{icon}</span>}
      </Link>
    </div>
  );
}

export default LinkButton;
