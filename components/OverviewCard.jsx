
function OverviewCard({ title, Icon, number, idx, onClick }) {
  return (

      <div
            key={idx}
            onClick={onClick}
            className="cursor-pointer bg-white rounded-2xl p-5 border-teal-50 border-[.11rem] hover:bg-teal-50 transition"
          >
            <div className="flex items-center space-x-3">
              <Icon className="w-8 text-teal-400" />
              <div>
                <h2 className="text-xl font-medium text-teal-700">
                  {title}
                </h2>
                <p className="text-gray-500 text-lg">{number}</p>
              </div>
            </div>
          </div>
  );
}

export default OverviewCard;
