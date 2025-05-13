function Button({
  text,
  backgroundColor,
  hoverBackgroundColor,
  textColor,
  icon,
  className,
  onClick,
  disabled,
  type,
}) {
  return (
    <div className="inline-block">
      <button
        type={type}
        disabled={disabled}
        onClick={() => onClick?.()}
        className={`${className} ${textColor ? textColor : "text-white"} ${
          disabled
            ? "bg-gray-300"
            : `${
                backgroundColor || "bg-blue-700"
              }   hover:bg-blue-800 cursor-pointer `
        }  hover:${hoverBackgroundColor} font-semibold  text-xs flex flex-row items-center justify-center gap-2
      
    py-2 px-5 rounded-lg `}
      >
        <span className="capitalize">{text}</span>
        {icon && <span className="">{icon}</span>}
      </button>
    </div>
  );
}

export default Button;
