import React from "react";
import { Link } from "react-router-dom";

function OverviewCard({ children, title, Icon, number, idx, onClick }) {
  return (

      <div
            key={idx}
            onClick={onClick}
            className="cursor-pointer bg-white rounded-2xl p-5 border-teal-100 border-2 hover:shadow-md hover:bg-teal-50 transition"
          >
            <div className="flex items-center space-x-3">
              <Icon className="w-8 h-8 text-teal-500" />
              <div>
                <h2 className="text-xl font-semibold text-teal-700">
                  {title}
                </h2>
                <p className="text-gray-500 text-xl">{number}</p>
              </div>
            </div>
          </div>
  );
}

export default OverviewCard;
