import { Button as MUIButton } from "@mui/material";
import { Button as TWButton } from "@material-tailwind/react";
import { useNavigate } from "react-router-dom";


function LinkButton({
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
  replace,
  to,
}) {

  const navigate = useNavigate()
  return (
    <TWButton
      disabled={disabled}
      onClick={() => to ? navigate(to,{replace:replace}):false}
      className={`normal-case disabled:bg-teal-200 disabled:hover:[bg-teal-200] disabled:cursor-default cursor-pointer font-semibold ${className}`}
      type={type}
      variant={variant || "filled"}
    >
      {text}
    </TWButton>
  );
}

export default LinkButton;
