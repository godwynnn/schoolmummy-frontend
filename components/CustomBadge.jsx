function CustomBadge({ text, status, color, className }) {

  return (
    <span
      className={`${className} text-[10px] text-${color}-600 bg-${color}-50  ${
        status == "danger"
          ? "text-red-600 bg-red-50" : status == 'warning' ?"text-amber-600 bg-amber-50"
          : "text-green-800 bg-green-50"
      } rounded-lg px-2 py-1 font-medium`}
    >
      {text}
    </span>
  );
}

export default CustomBadge;
