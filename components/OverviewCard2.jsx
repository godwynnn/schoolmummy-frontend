import React from 'react'

export default function ClickableCard({ item, idx, onClick }) {
  return (
    <div
            key={idx}
            onClick={onClick}
            className="cursor-pointer bg-white rounded-2xl p-5 border-teal-100 border-2 hover:shadow-md hover:bg-teal-50 transition"
          >
            <div className="flex items-center space-x-3">
              <item.icon className="w-8 h-8 text-teal-500" />
              <div>
                <h2 className="text-xl font-semibold text-teal-700">
                  {item.title}
                </h2>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            </div>
          </div>
        
  )
}
