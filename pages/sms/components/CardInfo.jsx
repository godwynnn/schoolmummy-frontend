export default function CardInfo({ user, role }) {
  return (
    <div className="flex flex-col mt-2">
      <p className="text-white uppercase font-bold leading-tight truncate">
        {user.first_name}
      </p>
      <p className="text-white text-sm font-semibold leading-tight truncate">
        {user.last_name}
      </p>
      <p className="text-white font-medium text-xs uppercase">{role}</p>
    </div>
  );
}
