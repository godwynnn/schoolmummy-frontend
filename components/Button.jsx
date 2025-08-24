import { Button as MUIButton } from "@mui/material";
import { Button as TWButton } from "@material-tailwind/react";
function Button({
  text,
  backgroundColor,
  hoverBackgroundColor,
  textColor,
  Icon,
  variant,
  className,
  onClick,
  disabled,
  type,
  fullWidth
}) {
  return (
    <TWButton
      disabled={disabled}
      onClick={() => onClick?.()}
      className="normal-case disabled:bg-teal-200 disabled:hover:bg-teal-200 disabled:shadow-none disabled:cursor-default cursor-pointer font-semibold"
      type={type || 'submit'}
      variant={variant || "filled"}
      fullWidth={fullWidth}
    >
      {text}
    </TWButton>

    // <button
    //   type={type}
    //   disabled={disabled}
    //   onClick={() => onClick?.()}
    //   className={`${className} ${textColor ? textColor : "text-white"} ${
    //     disabled
    //       ? "bg-teal-200"
    //       : `${backgroundColor || "bg-teal-500"} ${
    //           hoverBackgroundColor? 'hover:'+ hoverBackgroundColor: "hover:bg-teal-400"
    //         } cursor-pointer `
    //   } font-semibold text-xs md:text-sm capitalize

    // p-2 px-5 rounded-full `}
    // >
    //   {text}
    //   {/* <span className="capitalize">{text}</span>
    //     {Icon &&<Icon width={20} className="inline ml-2 mb-1" />} */}
    // </button>
  );
}

export default Button;
