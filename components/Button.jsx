function Button({
  text,
  backgroundColor,
  hoverBackgroundColor,
  textColor,
  icon,
  className,
  onClick,
  disabled,
}) {
  return (
    <button
      disabled={disabled}
      onClick={() => onClick?.()}
      className={`${className} ${textColor ? textColor : "text-white"} ${
        disabled
          ? "bg-gray-300"
          : `${backgroundColor || 'bg-blue-700'}   hover:bg-blue-800 cursor-pointer `
      }  hover:${hoverBackgroundColor} font-semibold  text-xs sm:text-sm h-10 
      
    py-1 px-5 rounded-lg items-center`}
    >
      {text}
      {icon && <span className="ml-2">{icon}</span>}
    </button>
  );
}

export default Button;
