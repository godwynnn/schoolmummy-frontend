import React from "react";
import { Link } from "react-router-dom";

function Students({ students }) {
  return (
    <div className="w-full flex flex-col items-center">

        {
            students?.length > 0?
      <div className="w-full md:w-xl p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-8 dark:bg-gray-800 dark:border-gray-700">
        <div className="flex items-center justify-end mb-4">
          <Link
            to="#"
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-500"
          >
            View all
          </Link>
        </div>
        <div className="flex items-center flex-col w-full">
          <ul
            role="list"
            className="divide-y divide-gray-200 dark:divide-gray-700 w-full"
          >
            <li className="py-3 sm:py-4 border p-3 border-gray-200 rounded-3xl">
              <div className="flex items-center">
                <div className="shrink-0">
                  <img
                    className="w-8 h-8 rounded-full"
                    src="/docs/images/people/profile-picture-1.jpg"
                    alt="Neil image"
                  />
                </div>
                <div className="flex-1 min-w-0 ms-4">
                  <p className="text-sm font-medium text-gray-900 truncate dark:text-white">
                    Neil Sims
                  </p>
                  <p className="text-sm text-gray-500 truncate dark:text-gray-400">
                    email@windster.com
                  </p>
                </div>
                <div className="inline-flex items-center text-gray-900 dark:text-white">
                  <Link className="text-sm" to={"/admin/student"}>
                    See more
                  </Link>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
      :
      <div>No student found</div>
        }
    </div>
  );
}

export default Students;
