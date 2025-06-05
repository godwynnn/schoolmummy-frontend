import React from "react";
import { useModalContext } from "../../contexts/ModalContext";
import Button from "../../components/Button";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import EditAboutMe from "../../components/teacher/EditAboutMe";
import CircularLoading from "../../components/CircularLoading";
import UploadIntroVideo from "../../components/teacher/UploadIntroVideo";
import { ENDPOINT } from "../../utils/env";
import {
  AddPhotoAlternateOutlined,
  BookOnline,
  BookOutlined,
  FacebookRounded,
  ImageOutlined,
  InfoOutline,
  Instagram,
  LinkedIn,
  PictureAsPdfOutlined,
  Videocam,
} from "@mui/icons-material";
import {
  AtSymbolIcon,
  DocumentCheckIcon,
  LinkIcon,
  UserIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";
import UploadResume from "../../components/teacher/UploadResume";
import PDFURLViewer from "../../components/PDFURLViewer";
import PDFURLThumbnail from "../../components/PDFURLThumbnail";
import EditSocial from "../../components/teacher/EditSocial";
import EditUsername from "../../components/teacher/EditUsername";
import { useUserContext } from "../../contexts/UserContext";
import EditSubjects from "../../components/teacher/EditSubjects";
import UploadCoverPhoto from "../../components/teacher/UploadCoverPhoto";

function EditProfessionalProfile() {
  const { teacherProfiles, setTeacherProfiles } = useTeacherProfilesContext();
  const { user } = useUserContext();
  const { setModalStatus } = useModalContext();
  return teacherProfiles != null ? (
    <div className="text-sm md:p-5 p-3">
      <p className="text-xl font-semibold">Professional Profile</p>
      <div className="border-b border-b-neutral-300 pb-3 mt-3">
        <div className=" flex flex-wrap justify-between items-center pb-2 font-semibold">
          <p className="flex gap-2">
            <AtSymbolIcon width={20} />
            <span>Username</span>
          </p>
          <Button
            text={"change"}
            className={"text-xs"}
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: (
                  <EditUsername
                    teacherProfiles={teacherProfiles}
                    setTeacherProfiles={setTeacherProfiles}
                  />
                ),
                title: "Change Username",
              }))
            }
          />{" "}
        </div>
        <div className="p-2">
          <p className="">{user.username}</p>
        </div>
      </div>
      <div className="border-b border-b-neutral-300 pb-3 mt-3">
        <div className=" flex flex-wrap justify-between items-center pb-2 font-semibold">
          <p className="flex gap-2">
            <ImageOutlined fontSize={'small'} />
            <span>Cover Photo</span>
          </p>
          <Button
            text={"change"}
            className={"text-xs"}
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: (
                  <UploadCoverPhoto
                    teacherProfiles={teacherProfiles}
                    setTeacherProfiles={setTeacherProfiles}
                  />
                ),
                title: "Change Username",
              }))
            }
          />{" "}
        </div>
        <div className="p-2">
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
                  <p>No photo uploaded</p>
                </div>
              )}
        </div>
      </div>
      <div className="border-b border-b-neutral-300 pb-3 mt-3">
        <div className=" flex flex-wrap justify-between items-center pb-2 font-semibold">
          <p className="flex gap-2">
            <InfoOutline fontSize={'small'} />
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
          <p className="mt-3" style={{ whiteSpace: "pre-wrap" }}>
            {teacherProfiles.professional.profile.about}
          </p>
        </div>
      </div>
      <div className="border-b border-b-neutral-300 pb-3 mt-3">
        <div className=" flex flex-wrap justify-between items-center pb-2 font-semibold">
          <p className="flex gap-2">
            <BookOutlined fontSize={'small'} />
            <span>Subjects</span>
          </p>
          <Button
            text={"Edit"}
            className={"text-xs"}
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: (
                  <EditSubjects
                    teacherProfiles={teacherProfiles}
                    setTeacherProfiles={setTeacherProfiles}
                  />
                ),
                title: "Edit Subjects",
              }))
            }
          />{" "}
        </div>
        <div className="p-2 flex flex-row flex-wrap gap-2">
         {
          teacherProfiles.professional.profile.subjects.map((subject)=>(
            <div className="rounded-full border-1 border-blue-500 px-2">
              <span className="text-xs">{subject.name}</span></div> ))
         }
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
            <div className="flex mt-5 w-full h-[200px] overflow-y-auto">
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
            <div className="flex mt-5">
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

      <div className="mt-3">
        <div className=" flex flex-wrap justify-between items-center pb-2 font-semibold">
          <p className="flex gap-2">
            <LinkIcon width={20} />
            <span>Social Links</span>
          </p>
          <Button
            text={"Edit"}
            className={"text-xs"}
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: (
                  <EditSocial
                    teacherProfiles={teacherProfiles}
                    setTeacherProfiles={setTeacherProfiles}
                  />
                ),
                title: "Edit Social Link",
              }))
            }
          />
        </div>

        <div className="p-2">
          <p className="mt-3">
            <span>
              {" "}
              <Instagram fontSize="small" /> <strong>Instagram:</strong>
            </span>{" "}
            {teacherProfiles.professional.profile.instagram_page}
          </p>
          <p className="mt-3">
            <span>
              {" "}
              <LinkedIn fontSize="small" /> <strong>Instagram:</strong>
            </span>{" "}
            {teacherProfiles.professional.profile.linkedin_page}
          </p>
          <p className="mt-3">
            <span>
              {" "}
              <FacebookRounded fontSize="small" /> <strong>Instagram:</strong>
            </span>{" "}
            {teacherProfiles.professional.profile.facebook_page}
          </p>
        </div>
      </div>
    </div>
  ) : (
    <CircularLoading />
  );
}

export default EditProfessionalProfile;
