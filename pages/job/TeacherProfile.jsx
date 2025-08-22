import React, { useEffect, useState } from "react";
import { useUserContext } from "../../contexts/UserContext";
import {
  AddLinkOutlined,
  FacebookRounded,
  Instagram,
  LinkedIn,
  PersonAddOutlined,
} from "@mui/icons-material";
import { useModalContext } from "../../contexts/ModalContext";
import { ENDPOINT } from "../../utils/env";
import CircularLoading from "../../components/CircularLoading";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useParams } from "react-router-dom";
import AutoPlayVideo from "../../components/AutoPlayVideo";
import NotFound from "../../components/NotFound";


function TeacherProfile() {
  const [teacherProfile, setTeacherProfile] = useState(null);
  const [showMoreAbout, setShowMoreAbout] = useState(false);
  const params = useParams();
  const username = params.username;

  useEffect(() => {
    GET({ url: "/job/teacher", params: { username: username } })
      .then((response) => {
        if (response.status == "success") {
          setTeacherProfile(() => response.teacher);
            document.title = `${teacherProfile?.user?.first_name} ${teacherProfile?.user?.last_name} - SchoolMummy`;

        } else if (response.error) {
          setTeacherProfile(()=>false)
            document.title = `Not found - SchoolMummy`;

          // toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  }, []);

  return (
    <div className="relative">
      {teacherProfile != null ? teacherProfile ? (
        <>
          <div className="relative ">
            <div>
              {teacherProfile.cover_photo ? (
                <div className="md:h-[250px] h-[150px]  overflow-hidden">
                  <img
                    src={ENDPOINT + teacherProfile.cover_photo}
                    className=""
                    alt=""
                  />
                </div>
              ) : (
                <div className="bg-gray-100 h-[150px]  w-full items-center justify-center flex"></div>
              )}
            </div>
            <div className="flex flex-row px-4">
              <div className="md:-mt-16 -mt-10">
                {teacherProfile.user.avatar ? (
                  <img
                    className="md:w-32 md:h-32 h-20 w-20  rounded-full  md:border-5 border border-3 border-white "
                    src={ENDPOINT + teacherProfile.user.avatar}
                    alt={teacherProfile.user.first_name[0]}
                  />
                ) : (
                  <div className="md:w-32 md:h-32 h-20 w-20 rounded-full md:border-5 border-3 border-white bg-blue-200 items-center justify-center flex">
                    <span className="text-4xl">
                      {teacherProfile.user.first_name[0]}
                    </span>
                  </div>
                )}
              </div>
              {/* <div className="flex flex-1 justify-end flex flex-row gap-1 items-center">
                <div
                  className="h-10 w-10 hover:bg-gray-200 border border-neutral-300 rounded-full flex items-center justify-center cursor-pointer"
                  title="Connet"
                >
                  <AddLinkOutlined fontSize={"small"} className="" />
                </div>
                <div>
                  <LinkButton
                    to={"/sms/teacher/profile/edit"}
                    text={"Invite"}
                    icon={<PersonAddOutlined fontSize="small" className="" />}
                  />
                </div>
              </div> */}
            </div>
          </div>

          <div className="md:p-5 p-3">
            <div>
              <div>
                <p className="text-xl font-bold leading-none">
                  {teacherProfile.user.first_name}{" "}
                  {teacherProfile.user.last_name}
                </p>
                {teacherProfile.user.username && (
                  <p className="text-gray-600">
                    @{teacherProfile.user.username}
                  </p>
                )}
              </div>
              <div>
                <div className="mt-3">
                  <span
                    className={`text-sm text-gray-800 ${
                      showMoreAbout ? "hidden" : "line-clamp-2"
                    }`}
                  >
                    {teacherProfile.about}
                  </span>

                  <button
                    className={`${
                      showMoreAbout ? "hidden" : ""
                    } text-blue-500 text-sm cursor-pointer`}
                    onClick={() => setShowMoreAbout((current) => !current)}
                  >
                    {showMoreAbout ? "See less" : "See more"}
                  </button>
                  <p
                    className={`text-sm text-gray-800 ${
                      showMoreAbout ? "" : "hidden"
                    }`}
                  >
                    {teacherProfile.about}
                    <button
                      className="text-blue-500 text-sm cursor-pointer inline-block pl-1"
                      onClick={() => setShowMoreAbout((current) => !current)}
                    >
                      {" "}
                      {showMoreAbout ? "See less" : "See more"}
                    </button>
                  </p>
                </div>
              </div>
              {teacherProfile.intro_video ? (
                <div className="mt-5">
                  <div className="flex flex-col items-center mt-5 w-full">
                    <AutoPlayVideo
                      src={`${ENDPOINT + teacherProfile.intro_video}`}
                      width="640"
                      height="360"
                      controls
                    />
                  </div>
                </div>
              ) : (
                ""
              )}
              <div className="mt-5">
                <p className="font-semibold text-md">Subjects</p>
                <div className="flex flex-row flex-wrap gap-2">
                  {teacherProfile.subjects.map((subject) => (
                    <span className="text-xs flex items-center leading-none rounded-full text-white border-1 bg-teal-400 px-2 py-1 leading-none">
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-5">
                <p className="font-semibold text-md">Social Links</p>
                <div className="flex md:flex-row flex-wrap flex-col gap-3 md:gap-5 text-gray-500 text-xs">
                  <p>
                    <Instagram fontSize="small" className="text-gray-500" />{" "}
                    <a
                      href={`${teacherProfile.instagram_page}`}
                      target="_blank"
                    >
                      {teacherProfile.instagram_page}
                    </a>{" "}
                  </p>
                  <p>
                    <FacebookRounded fontSize="small" />{" "}
                    <a href={`${teacherProfile.facebook_page}`} target="_blank">
                      {teacherProfile.facebook_page}
                    </a>{" "}
                  </p>
                  <p>
                    <LinkedIn fontSize="small" />{" "}
                    <a href={`${teacherProfile.linkedin_page}`} target="_blank">
                      {teacherProfile.linkedin_page}
                    </a>{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      ): <NotFound></NotFound> : (
        <div className="p-5">
          <CircularLoading className={""} />
        </div>
      )}
    </div>
  );
}

export default TeacherProfile;
