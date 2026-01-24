import { Button as FBButton } from "flowbite-react";
import { Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

function Button({
  text,
  color = "teal", // brand color
  pill = true,
  isLoading,
  size = "sm",
  onClick,
  disabled,
  type = "submit",
  className = "",
  fullWidth,
  Icon,
  useDefault,
  variant = "filled", // "filled" | "outline" | "ghost"
  to, // link path or url
  target = "_self",
}) {
  const variantStyles = {
    filled: `bg-${color}-500 hover:bg-${color}-600 text-white`,
    outline: `border border-${color}-400 text-${color}-500 hover:bg-${color}-50`,
    ghost: `text-${color}-500 hover:bg-${color}-50`,
  };

  let ComponentProps = {};
  let asComponent = "button";

  if (to) {
    const isExternal = /^https?:\/\//.test(to);

    if (isExternal) {
      asComponent = "a";
      ComponentProps = { href: to, target };
    } else {
      asComponent = Link;
      ComponentProps = { to };
    }
  } else {
    ComponentProps = {
      type,
      onClick: () => onClick?.(),
    };
  }

  return useDefault ? (
    <FBButton
      className={`${className}   ${variantStyles[variant]}`}
      children={text}
    />
  ) : (
    <FBButton
      as={asComponent}
      {...ComponentProps}
      disabled={disabled}
      // pill={pill}
      fullSized
      size={size}
      // Force inline layout, like a regular <button>
      className={`inline-flex items-center justify-center ${fullWidth ? "" : "w-45 max-w-full"} px-5 cursor-pointer
        disabled:bg-${color}-200 disabled:hover:bg-${color}-200 disabled:shadow-none disabled:cursor-default
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {isLoading ? (
        <Loader2 size={15} className="animate-spin  mr-2" />
      ) : (
        Icon && <Icon className="w-4 h-4 mr-2" />
      )}
      {text}
    </FBButton>
  );
}

export default Button;
