function Button({
  text,
  backgroundColor,
  hoverBackgroundColor,
  textColor,
  Icon,
  className,
  onClick,
  disabled,
  type,
}) {
  return (
      <button
        type={type}
        disabled={disabled}
        onClick={() => onClick?.()}
        className={`${className} ${textColor ? textColor : "text-white"} ${
          disabled
            ? "bg-gray-300"
            : `${
                backgroundColor || "bg-blue-500"
              }   hover:bg-blue-600 cursor-pointer `
        }  hover:${hoverBackgroundColor} font-semibold text-sm
      
    py-2 px-5 rounded-full `}
      >
        <span className="capitalize">{text}</span>
        {Icon &&<Icon width={20} className="inline ml-2 mb-1" />}
      </button>
  );
}

export default Button;
