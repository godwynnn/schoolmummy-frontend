import React, { useEffect, useRef, useState } from "react";
import useResizeObserver from "use-resize-observer";
import { useUserContext } from "../../contexts/UserContext";
import PersonalDetails from "../../components/PersonalDetails";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import Button from "../../components/Button";
import {
  AddPhotoAlternateOutlined,
  Edit,
  FacebookRounded,
  Instagram,
  LinkedIn,
} from "@mui/icons-material";
import UploadCoverPhoto from "../../components/teacher/UploadCoverPhoto";
import { useModalContext } from "../../contexts/ModalContext";
import { ENDPOINT } from "../../utils/env";
import CircularLoading from "../../components/CircularLoading";
import { PencilIcon } from "@heroicons/react/24/outline";
import LinkButton from "../../components/LinkButton";

function TeacherProfile() {
  document.title = "My Profile - SchoolMummy";

  const { user } = useUserContext();
  const { teacherProfiles, setTeacherProfiles } = useTeacherProfilesContext();
  const [activeTab, setActiveTab] = useState(0);
  const { setModalStatus } = useModalContext();
  const [showMoreAbout, setShowMoreAbout] = useState(false);
  return (
    <div className="relative">
      {teacherProfiles != null ? (
        <>
          <div className="relative ">
            <div>
              {teacherProfiles?.professional?.profile.cover_photo ? (
                <div className="md:h-[250px] h-[150px]  overflow-hidden">
                  <img
                    src={
                      ENDPOINT +
                      teacherProfiles?.professional?.profile.cover_photo
                    }
                    className=""
                    alt=""
                  />
                </div>
              ) : (
                <div className="bg-gray-100 h-[150px]  w-full items-center justify-center flex">
                  <Button
                    onClick={() =>
                      setModalStatus(() => ({
                        isOpen: true,
                        content: (
                          <UploadCoverPhoto
                            teacherProfiles={teacherProfiles}
                            setTeacherProfiles={setTeacherProfiles}
                          />
                        ),
                        title: "Edit About Me",
                      }))
                    }
                    text={"Upload Cover Photo"}
                    className={"bg-transparent"}
                    hoverBackgroundColor={"hover:bg-blue-100"}
                    textColor={"text-blue-500 border-2"}
                    Icon={AddPhotoAlternateOutlined}
                  />
                </div>
              )}
            </div>

            <div className="absolute md:-mt-16 -mt-10 ml-5">
              {user?.avatar ? (
                <img
                  className="md:w-32 md:h-32 h-20 w-20 mx-auto rounded-full  md:border-5 border-3 border-white "
                  src={ENDPOINT + user?.avatar}
                  alt={user?.first_name[0]}
                />
              ) : (
                <div className="md:w-32 md:h-32 h-20 w-20 rounded-full md:border-5 border-3 border-white mx-auto bg-blue-200 items-center justify-center flex">
                  <span className="text-4xl">{user?.first_name[0]}</span>
                </div>
              )}
            </div>
            <div className="flex justify-end mt-3 md:pr-5 pr-3">
              <LinkButton to={"/sms/teacher/profile/edit"} text={"Edit Profile"} />
            </div>
          </div>

          <div className="md:mt-3 mt-3 md:p-5 p-3">
            <div>
              <div>
                <p className="text-xl font-bold leading-none">
                  {user.first_name} {user.last_name}
                </p>
                {user?.username && (
                  <p className="text-gray-600">@{user?.username}</p>
                )}
              </div>
              <div>
                <p className="mt-3">
                  <span
                    className={`text-sm text-gray-800 ${
                      showMoreAbout ? "hidden" : "line-clamp-2"
                    }`}
                  >
                    {teacherProfiles?.professional.profile.about}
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
                    {teacherProfiles?.professional.profile.about}
                    <button
                      className="text-blue-500 text-sm cursor-pointer inline-block pl-1"
                      onClick={() => setShowMoreAbout((current) => !current)}
                    >
                      {" "}
                      {showMoreAbout ? "See less" : "See more"}
                    </button>
                  </p>
                </p>
              </div>
              <div className="mt-5">
                <div className="flex flex-col items-center mt-5 w-full">
                  {teacherProfiles.professional.profile.intro_video ? (
                    <video
                      controls
                      className="w-md rounded-2xl"
                      src={`${
                        ENDPOINT +
                        teacherProfiles.professional.profile.intro_video
                      }`}
                    />
                  ) : (
                    <p className="text-center">No video uploaded</p>
                  )}
                </div>
              </div>
              <div className="mt-5">
                <p className="font-semibold text-md">Subjects</p>
                <div className="flex flex-row flex-wrap gap-2">
                  {teacherProfiles.professional.profile.subjects.map(
                    (subject) => (
                     
                        <span className="text-xs flex items-center leading-none rounded-full border-1 border-blue-500 px-2 py-1 leading-none">
                          {subject.name}
                        </span>
                     
                    )
                  )}
                </div>
              </div>
              <div className="mt-5">
                <p className="font-semibold text-md">Social Links</p>
                <div className="flex md:flex-row flex-wrap flex-col gap-3 md:gap-5 text-gray-500 text-xs">
                  <p>
                    <Instagram fontSize="small" className="text-gray-500" />{" "}
                    <a
                      href={`${teacherProfiles.professional.profile.instagram_page}`}
                      target="_blank"
                    >
                      {teacherProfiles.professional.profile.instagram_page}
                    </a>{" "}
                  </p>
                  <p>
                    <FacebookRounded fontSize="small" />{" "}
                    <a
                      href={`${teacherProfiles.professional.profile.facebook_page}`}
                      target="_blank"
                    >
                      {teacherProfiles.professional.profile.facebook_page}
                    </a>{" "}
                  </p>
                  <p>
                    <LinkedIn fontSize="small" />{" "}
                    <a
                      href={`${teacherProfiles.professional.profile.linkedin_page}`}
                      target="_blank"
                    >
                      {teacherProfiles.professional.profile.linkedin_page}
                    </a>{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="p-5">
          <CircularLoading className={""} />
        </div>
      )}
    </div>
  );
}

export default TeacherProfile;
