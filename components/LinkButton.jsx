import { Link as ReactLink} from "react-router-dom";

function LinkButton({
  text,
  backgroundColor,
  hoverBackgroundColor,
  textColor,
  icon,
  className,
  to,
}) {
  return (
   

    <ReactLink
      to={to}
      className={`${className} ${backgroundColor} hover:${hoverBackgroundColor} bg-blue-700  hover:bg-blue-800 text-xs sm:text-sm h-10
    ${textColor} text-white py-1 px-5 rounded-lg items-center flex flex-row justify-center font-semibold`}
    >
        <span> {text}</span> {icon && <span className="ml-2">{icon}</span> }
      
    </ReactLink>
    
  );
}

export default LinkButton;
