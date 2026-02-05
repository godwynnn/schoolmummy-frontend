export default function LargeOverviewCard({
  title,
  Icon,
  number,
  idx,
  onClick,
  Button,
  text,
}) {
  return (
    <div className="border-gray-100 border-2 bg-gray-50 rounded-2xl p-5 hover:bg-sky-50 transition min-h-50 relative">
      <div className="">
        {Icon && <Icon className="w-8 h-8 text-sky-400" />}
        <div className="flex justify-between flex-row">
          <h2 className="text-lg font-medium text-gray-800">{title}</h2>
          <p className="text-gray-600 text-lg">{number}</p>
        </div>
        <div className="bottom-0 absolute pb-5">
          {text && <p className="text-sm mt-20 text-gray-600">{text}</p>}

          {Button ? <div className="mt-5">{Button}</div> : ""}
        </div>
      </div>
    </div>
  );
}
