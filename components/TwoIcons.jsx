
export default function TwoIcons({Icon1, Icon2, backgroundColor}) {
  return (
    <span className="relative ">
      <Icon1.Icon size={20} />
      <span className={`${backgroundColor && backgroundColor} h-3 w-3 rounded-full absolute top-2 -right-1 flex items-center justify-center`}>
        <Icon2.Icon size={15} className="" />
      </span>
    </span>
  );
}
