import React from 'react'
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function ScoreItem({score}) {
  return (
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
    <th
      scope="row"
      className="flex items-center px-6 py-4 text-gray-900 whitespace-nowrap dark:text-white"
    >
      <div className="flex items-center">
        <div className="shrink-0">
          <img
            className="w-8 h-8 rounded-full"
            src={ENDPOINT + score.student.passport_photograph}
            alt="Neil image"
          />
        </div>
        <div className="flex-1 min-w-0 ms-4">
          <p className="text-sm font-medium text-gray-900 truncate dark:text-white">
            {score.student.first_name} {score.student.last_name}
          </p>
          {/* <p className="text-sm text-gray-500 truncate dark:text-gray-400">
            {score.student.current_class.section.name}{" "}
            {score.student.current_class.index}
          </p> */}
        </div>
      </div>
    </th>
    <td className="px-6 py-4">{score.ca}</td>
    <td className="px-6 py-4">{score.test}</td>
    <td className="px-6 py-4">{score.mid_term_project}</td>
    <td className="px-6 py-4">{score.mid_term_exam}</td>
    <td className="px-6 py-4">{score.final_exam}</td>

    <td className="px-6 py-4">{score.total}</td>
    <td className="px-6 py-4">
      <a
        href="#"
        className="font-medium text-blue-600 dark:text-blue-500 hover:underline"
      >
        Edit
      </a>
    </td>
  </tr>
  )
}

export default ScoreItem