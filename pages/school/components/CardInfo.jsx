export default function CardInfo({ user, role }) {
  return (
    <div className="flex flex-col mt-2">
      <p className="text-white uppercase text-sm font-bold leading-tight truncate">
        {user.first_name}
      </p>
      <p className="text-white text-xs font-semibold leading-tight truncate">
        {user.last_name}
      </p>
      <p className="text-white text-[10px] uppercase">{role}</p>
    </div>
  );
}
