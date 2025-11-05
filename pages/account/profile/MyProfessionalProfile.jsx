import {
  AddPhotoAlternateOutlined,
  FacebookRounded,
  Instagram,
  LinkedIn,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import UploadCoverPhoto from "../../../components/teacher/UploadCoverPhoto";
import { useModalContext } from "../../../contexts/ModalContext";
import { useUserContext } from "../../../contexts/UserContext";
import { ENDPOINT } from "../../../utils/env";
import { submitRequest } from "../../../utils/submitRequest";

export default function MyProfessionalProfile() {
  document.title = "My Profile - SchoolMummy";

  const { user } = useUserContext();
  const { setModalStatus } = useModalContext();
  const [showMoreAbout, setShowMoreAbout] = useState(false);
  const [professionalProfile, setProfessionalProfile] = useState(null);
  useEffect(() => {
    submitRequest({
      url: "/account/professional",
      method:"GET",
      onSuccess: (response) => {
        if (response.status == "success") {
          setProfessionalProfile(() => response.profile);
          document.title = `${professionalProfile?.user?.first_name} ${professionalProfile?.user?.last_name} - SchoolMummy`;
        } else if (response.error) {
          setProfessionalProfile(() => false);
          document.title = `Not found - SchoolMummy`;
        }
      },
      onError: (error) => {
        toast.error("error", error);
      },
    });
  }, []);

  return (
    <div className="relative">
      {user != null ? (
        <>
          <div className="relative ">
            <div>
              {professionalProfile?.cover_photo ? (
                <div className="md:h-[250px] h-[150px]  overflow-hidden">
                  <img
                    src={ENDPOINT + professionalProfile?.cover_photo}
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
                            professionalProfile={professionalProfile}
                            setProfessionalProfile={setProfessionalProfile}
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
              <Button to={"/profile/professional/edit"} text={"Edit Profile"} />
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
                    {professionalProfile?.about}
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
                    {professionalProfile?.about}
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
                  {professionalProfile?.intro_video ? (
                    <video
                      controls
                      className="w-md rounded-2xl"
                      src={`${ENDPOINT + professionalProfile?.intro_video}`}
                    />
                  ) : (
                    <p className="text-center">No video uploaded</p>
                  )}
                </div>
              </div>
              <div className="mt-5">
                <p className="font-semibold text-md">Subjects</p>
                <div className="flex flex-row flex-wrap gap-2">
                  {professionalProfile?.subjects.map((subject) => (
                    <span className="text-xs flex items-center leading-none rounded-full border-1 border-blue-500 px-2 py-1 leading-none">
                      {subject.name}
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
                      href={`${professionalProfile?.instagram_page}`}
                      target="_blank"
                    >
                      {professionalProfile?.instagram_page}
                    </a>{" "}
                  </p>
                  <p>
                    <FacebookRounded fontSize="small" />{" "}
                    <a
                      href={`${professionalProfile?.facebook_page}`}
                      target="_blank"
                    >
                      {professionalProfile?.facebook_page}
                    </a>{" "}
                  </p>
                  <p>
                    <LinkedIn fontSize="small" />{" "}
                    <a
                      href={`${professionalProfile?.linkedin_page}`}
                      target="_blank"
                    >
                      {professionalProfile?.linkedin_page}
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
