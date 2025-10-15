export default function ClickableCard({ item, idx, onClick }) {
  return (
    <div
      key={idx}
      onClick={onClick}
      className="cursor-pointer bg-teal-50 rounded-2xl p-5 hover:bg-teal-100 transition"
    >
      <div className="flex items-center space-x-3">
        <item.icon className="w-5 h-5 text-teal-400" />
        <div>
          <h2 className="text-lg font-semibold text-teal-700">{item.title}</h2>
          <p className="text-gray-500 text-xs">{item.desc}</p>
        </div>
      </div>
    </div>
  );
}
