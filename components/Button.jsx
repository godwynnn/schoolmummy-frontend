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
                backgroundColor || "bg-teal-500"
              } ${hoverBackgroundColor || 'hover:bg-teal-400'} cursor-pointer `
        } font-semibold text-xs md:text-sm
      
    p-2 px-5 rounded-full `}
      >
        <span className="capitalize">{text}</span>
        {Icon &&<Icon width={20} className="inline ml-2 mb-1" />}
      </button>
  );
}

export default Button;
