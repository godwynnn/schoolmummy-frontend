import React from "react";
import { useModalContext } from "../../contexts/ModalContext";
import Button from "../../components/Button";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import EditAboutMe from "../../components/teacher/EditAboutMe";
import CircularLoading from "../../components/CircularLoading";
import UploadIntroVideo from "../../components/teacher/UploadIntroVideo";
import { ENDPOINT } from "../../utils/env";
import { PictureAsPdfOutlined, Videocam } from "@mui/icons-material";
import {
  DocumentCheckIcon,
  UserIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";
import UploadResume from "../../components/teacher/UploadResume";
import PDFURLViewer from "../../components/PDFURLViewer";
import PDFURLThumbnail from "../../components/PDFURLThumbnail";

function ProfessionalProfile() {
  const { teacherProfiles, setTeacherProfiles } = useTeacherProfilesContext();

  const { setModalStatus } = useModalContext();
  return teacherProfiles != null ? (
    <div className="text-sm">
      <div>
        <div className="border-b border-b-neutral-300 pb-3 ">
          <div className=" flex flex-wrap justify-between items-center pb-2 font-semibold">
            <p className="flex gap-2">
              <UserIcon width={20} />
              <span>About Me</span>
            </p>
            <Button
              text={"Edit"}
              className={"text-xs"}
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <EditAboutMe
                      teacherProfiles={teacherProfiles}
                      setTeacherProfiles={setTeacherProfiles}
                    />
                  ),
                  title: "Edit About Me",
                }))
              }
            />{" "}
          </div>
          <div className="p-2">
            <p className="mt-3">{teacherProfiles.professional.profile.about}</p>
          </div>
        </div>
      </div>
      <div className="mt-3">
        <div className="border-b border-b-neutral-300 ">
          <div className="flex flex-wrap justify-between items-center pb-2 font-semibold">
            <p className="flex gap-2 ">
              <VideoCameraIcon width={20} />
              <span>Introduction Video</span>
            </p>
            <Button
              text={"Upload Video"}
              className={"text-xs"}
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <UploadIntroVideo
                      teacherProfiles={teacherProfiles}
                      setTeacherProfiles={setTeacherProfiles}
                    />
                  ),
                  title: "Upload Introduction Video",
                }))
              }
            />{" "}
          </div>
          <div className="p-2">
            <div className="flex mt-10 w-full h-[200px] overflow-y-auto">
              {teacherProfiles.professional.profile.intro_video ? (
                <video
                  controls
                  className="w-full"
                  src={`${
                    ENDPOINT + teacherProfiles.professional.profile.intro_video
                  }`}
                />
              ) : (
                <p className="text-center">No video uploaded</p>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3">
        <div className="border-b border-b-neutral-300 ">
          <div className="flex flex-wrap justify-between items-center pb-2 font-semibold">
            <p className="flex gap-2">
              <DocumentCheckIcon width={20} />
              <span>Resume</span>
            </p>
            <Button
              text={"Upload Resume"}
              className={"text-xs"}
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <UploadResume
                      teacherProfiles={teacherProfiles}
                      setTeacherProfiles={setTeacherProfiles}
                    />
                  ),
                  title: "Upload Your Resume",
                }))
              }
            />{" "}
          </div>
          <div className="p-2">
            <div className="flex mt-10">
              {teacherProfiles.professional.profile.cv ? (
                <div className="">
                  <div className="shadow-lg relative">
                    <PDFURLThumbnail
                      pdfUrl={`${
                        ENDPOINT + teacherProfiles.professional.profile.cv
                      }`}
                    />
                    <PictureAsPdfOutlined
                      fontSize="medium"
                      htmlColor="red"
                      className="absolute right-2 top-2"
                    />
                  </div>
                  <p>
                    {teacherProfiles.professional.profile.cv &&
                      teacherProfiles.professional.profile.cv.split("/").at(-1)}
                  </p>
                </div>
              ) : (
                <p className="text-center">No Resume uploaded</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <CircularLoading />
  );
}

export default ProfessionalProfile;
