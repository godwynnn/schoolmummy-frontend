export default function ClickableCard({ item, idx, onClick }) {
  return (
    <div
      key={idx}
      onClick={onClick}
      className="cursor-pointer bg-gray-50 rounded-2xl p-5 hover:bg-sky-50 transition"
    >
      <div className="flex items-center space-x-3">
        <item.icon className="w-5 h-5 text-sky-700" />
        <div>
          <h2 className="text-md font-medium text-sky-700 capitalize">
            {item.title}
          </h2>
          <p className="text-gray-500 text-xs">{item.desc}</p>
        </div>
      </div>
    </div>
  );
}
