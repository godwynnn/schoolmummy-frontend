import React from "react";
import { Link } from "react-router-dom";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function ApplicationCard({ application }) {
  return (
    application.teacher && (
      <div className="border-t border-gray-200 w-full">
        <div className="flex flex-col flex-1 w-full">
          <Link
            className="hover:bg-gray-100 block md:p-3 p-2 flex flex-row gap-2 flex-wrap items-start"
            to={`/job/application/${application.job}/${application.id}`}
          >
            <div className="md:w-12 md:h-12 w-10 h-10">
              {application.teacher.user.avatar ? (
                <img
                  className="md:w-12 md:h-12 w-10 h-10 rounded-full"
                  src={ENDPOINT + application.teacher.user.avatar}
                  alt={application.teacher?.first_name}
                />
              ) : (
                <div className="md:w-12 md:h-12 w-10 h-10 rounded-full bg-green-200 text-3xl items-center justify-center flex">
                  {application.teacher?.user.first_name[0]}
                </div>
              )}
            </div>
            <div className="flex-1 flex-col flex gap-1">
              <div className="flex-col md:flex-row flex flex-wrap md:gap-2 md:items-center md:text-lg">
                <p className="font-semibold  text-gray-900 leading-none">
                  {application.teacher.user.first_name}{" "}
                  {application.teacher.user.last_name}
                </p>
                <p className="text-gray-500  leading-none">
                  {application.teacher.user.username &&
                    "@" + application.teacher.user.username}
                </p>
              </div>

              <div className="flex flex-row flex-wrap gap-1 leading-none">
                {application.teacher.subjects.slice(0, 3).map((subject) => (
                  <span className="text-xs leading-none text-white rounded-full bg-teal-400 px-2 py-1 leading-none flex items-center">
                    {subject}
                  </span>
                ))}

                {application.teacher.subjects.length ? (
                  <span>
                    {" "}
                    {application.teacher.subjects.length - 3 > 0 &&
                      `+${application.teacher.subjects.length - 3}`}{" "}
                  </span>
                ) : (
                  ""
                )}
              </div>
              {
                application.cover_letter && 
              <div>
                <p className="mt-3 text-xs line-clamp-2">
                  {application.cover_letter}
                </p>
              </div>
              }
            </div>
          </Link>
        </div>
      </div>
    )
  );
}

export default ApplicationCard;
