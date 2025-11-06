import { FacebookRounded, Instagram, LinkedIn } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AutoPlayVideo from "../../../components/AutoPlayVideo";
import CircularLoading from "../../../components/CircularLoading";
import InlineItem from "../../../components/InlineItem";
import NotFound from "../../../components/NotFound";
import { ENDPOINT } from "../../../utils/env";
import { GET } from "../../../utils/request";
import toastMessage from "../../../utils/toast";

function ProfessionalProfile() {
  const [professionalProfile, setProfessionalProfile] = useState(null);
  const [showMoreAbout, setShowMoreAbout] = useState(false);
  const params = useParams();
  const username = params.username;

  useEffect(() => {
    GET({
      url: "/account/professional-profile",
      params: { username: username },
    })
      .then((response) => {
        if (response.status == "success") {
          setProfessionalProfile(() => response.profile);
          document.title = `${professionalProfile?.user?.first_name} ${professionalProfile?.user?.last_name} - SchoolMummy`;
        } else if (response.error) {
          setProfessionalProfile(() => false);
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
      {professionalProfile != null ? (
        professionalProfile ? (
          <>
            <div className="relative ">
              <div>
                {professionalProfile.cover_photo ? (
                  <div className="md:h-[250px] h-[150px]  overflow-hidden">
                    <img
                      src={ENDPOINT + professionalProfile.cover_photo}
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
                  {professionalProfile.user.avatar ? (
                    <img
                      className="md:w-32 md:h-32 h-20 w-20  rounded-full  md:border-5 border-3 border-white "
                      src={ENDPOINT + professionalProfile.user.avatar}
                      alt={professionalProfile.user.first_name[0]}
                    />
                  ) : (
                    <div className="md:w-32 md:h-32 h-20 w-20 rounded-full md:border-5 border-3 border-white bg-blue-200 items-center justify-center flex">
                      <span className="text-4xl">
                        {professionalProfile.user.first_name[0]}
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
                  <Button
                    to={"/profile/edit"}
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
                    {professionalProfile.user.first_name}{" "}
                    {professionalProfile.user.last_name}
                  </p>
                  {professionalProfile.username && (
                    <p className="text-gray-600">
                      @{professionalProfile.username}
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
                      {professionalProfile.about}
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
                      {professionalProfile.about}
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
                {professionalProfile.intro_video ? (
                  <div className="mt-5">
                    <div className="flex flex-col items-center mt-5 w-full">
                      <AutoPlayVideo
                        src={`${ENDPOINT + professionalProfile.intro_video}`}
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
                    {professionalProfile.subjects.map((subject) => (
                      <InlineItem item={subject.name} key={subject.id} />
                    ))}
                  </div>
                </div>
                <div className="mt-5">
                  <p className="font-semibold text-md">Social Links</p>
                  <div className="flex md:flex-row flex-wrap flex-col gap-3 md:gap-5 text-gray-500 text-xs">
                    <p>
                      <Instagram fontSize="small" className="text-gray-500" />{" "}
                      <a
                        href={`${professionalProfile.instagram_page}`}
                        target="_blank"
                      >
                        {professionalProfile.instagram_page}
                      </a>{" "}
                    </p>
                    <p>
                      <FacebookRounded fontSize="small" />{" "}
                      <a
                        href={`${professionalProfile.facebook_page}`}
                        target="_blank"
                      >
                        {professionalProfile.facebook_page}
                      </a>{" "}
                    </p>
                    <p>
                      <LinkedIn fontSize="small" />{" "}
                      <a
                        href={`${professionalProfile.linkedin_page}`}
                        target="_blank"
                      >
                        {professionalProfile.linkedin_page}
                      </a>{" "}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <NotFound></NotFound>
        )
      ) : (
        <div className="p-5">
          <CircularLoading className={""} />
        </div>
      )}
    </div>
  );
}

export default ProfessionalProfile;
