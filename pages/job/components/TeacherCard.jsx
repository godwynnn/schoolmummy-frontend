import { Link } from "react-router-dom";
import AutoPlayVideo from "../../../components/AutoPlayVideo";
import InlineItem from "../../../components/InlineItem";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function TeacherCard({ teacher }) {
  return (
    teacher.about &&
    teacher.subjects && (
      <div className="border-t border-gray-200 w-full">
        <div className="flex flex-col flex-1 w-full">
          <Link
            className="hover:bg-gray-100 md:p-3 p-2 flex flex-row gap-2 flex-wrap items-start"
            to={`/p/${teacher.user.username}`}
          >
            <div className="md:w-12 md:h-12 w-10 h-10">
              {teacher.user.avatar ? (
                <img
                  className="md:w-12 md:h-12 w-10 h-10 rounded-full"
                  src={ENDPOINT + teacher.user.avatar}
                  alt={teacher?.first_name}
                />
              ) : (
                <div className="md:w-12 md:h-12 w-10 h-10 rounded-full bg-green-200 text-3xl items-center justify-center flex">
                  {teacher?.user.first_name[0]}
                </div>
              )}
            </div>
            <div className="flex-1 flex-col flex gap-1">
              <div className="flex-col md:flex-row flex flex-wrap md:gap-2 md:items-center md:text-lg">
                <p className="font-semibold  text-gray-900 leading-none">
                  {teacher.user.first_name} {teacher.user.last_name}
                </p>
                <p className="text-gray-500  leading-none">
                  {teacher.user.username && "@" + teacher.user.username}
                </p>
              </div>

              <div className="flex flex-row flex-wrap gap-1 leading-none">
                {teacher.subjects.slice(0, 3).map((subject) => (
                  <InlineItem item={subject} key={subject.id} />
                ))}

                {teacher.subjects.length ? (
                  <span>
                    {" "}
                    {teacher.subjects.length - 3 > 0 &&
                      `+${teacher.subjects.length - 3}`}{" "}
                  </span>
                ) : (
                  ""
                )}
              </div>
            </div>
          </Link>
          <div className="md:p-5 md:pt-2 p-2">
            <span
              className={"text-sm text-gray-800 line-clamp-2"}
            >
              {teacher.about}
            </span>

            {teacher.intro_video ? (
              <AutoPlayVideo
                src={`${ENDPOINT + teacher.intro_video}`}
                width="320"
                height="180"
                controls
              />
            ) : (
              // <div className="z-10">
              //   <div className="flex flex-col items-center mt-5 w-full">
              //     <video
              //       controls
              //       className="w-md rounded-2xl"
              //       src={`${ENDPOINT + teacher.intro_video}`}
              //     />
              //   </div>
              // </div>
              ""
            )}
          </div>
        </div>
      </div>
    )
  );
}

export default TeacherCard;
