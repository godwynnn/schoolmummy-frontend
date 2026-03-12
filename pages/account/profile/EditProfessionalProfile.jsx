import {
  FacebookRounded,
  Instagram,
  LinkedIn,
  PictureAsPdfOutlined,
} from "@mui/icons-material";
import { Switch } from "@mui/material";
import {
  AtSign,
  Banknote,
  Book,
  Edit,
  Eye,
  FileCheck,
  Image,
  Info,
  Link,
  Video,
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import InlineItem from "../../../components/InlineItem";
import PDFURLThumbnail from "../../../components/PDFURLThumbnail";
import { useModalContext } from "../../../contexts/ModalContext";
import { ENDPOINT } from "../../../utils/env";
import { submitRequest } from "../../../utils/submitRequest";
import EditAboutMe from "./components/EditAboutMe";
import EditSocial from "./components/EditSocial";
import EditSubjects from "./components/EditSubjects";
import EditUsername from "./components/EditUsername";
import UploadCoverPhoto from "./components/UploadCoverPhoto";
import UploadIntroVideo from "./components/UploadIntroVideo";
import UploadResume from "./components/UploadResume";
import SetupPaymentDetails from "../../teacher/earnings/components/SetupPaymentDetails";

function EditProfessionalProfile() {
  const { setModalStatus } = useModalContext();
  const [professionalProfile, setProfessionalProfile] = useState(null);
  const [serviceFee, setServiceFee] = useState()


  document.title = `${professionalProfile?.user?.first_name} ${professionalProfile?.user?.last_name} - SchoolMummy`;
  useEffect(() => {
    submitRequest({
      url: "/account/professional",
      method: "GET",
      onSuccess: (response) => {
        console.log(response?.service_fee)
        if (response?.status == "success") {
          setServiceFee(response?.service_fee)
          setProfessionalProfile(() => response?.profile);
          
          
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
  const changeVisibility = (visible) => {
    submitRequest({
      url: "/account/professional",
      method: "PUT",
      data: { is_visible: visible },
      onSuccess: (response) => {
        if (response.status == "success") {
          toast.success("Visibility updated");
          setProfessionalProfile(() => response.profile);
        } else if (response.error) {
          document.title = `Not found - SchoolMummy`;
        }
      },
      onError: (response) => {
        toast.error(response.error || 'An error occured');
      },
    });
  };

  return professionalProfile != null ? (
    <div className="text-sm md:p-5 p-3">
      <p className="text-xl font-semibold">Professional Profile</p>
      <div className="border-b border-b-neutral-300 pb-3 mt-3">
        <div className=" flex flex-wrap justify-between items-center pb-2 font-semibold">
          <p className="flex gap-2">
            <Eye width={20} />
            <span>Profile Visibility</span>
          </p>

          <Switch
            checked={professionalProfile?.is_visible}
            onChange={(e) => changeVisibility(e.target.checked)}
            defaultChecked={professionalProfile?.is_visible}
          />
        </div>
        <div className="p-2">
          <p className="">
            {professionalProfile.is_visible ? "Visible" : "Not visible"}
          </p>
        </div>
      </div>
      <div className="border-b border-b-neutral-300 pb-3 mt-3">
        <div className=" flex flex-wrap justify-between items-center pb-2 font-semibold">
          <p className="flex gap-2">
            <AtSign width={20} />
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
                    setProfessionalProfile={setProfessionalProfile}
                    professionalProfile={professionalProfile}
                  />
                ),
                title: "Change Username",
              }))
            }
          />{" "}
        </div>
        <div className="p-2">
          <p className="">{professionalProfile.username}</p>
        </div>
      </div>
      <div className="border-b border-b-neutral-300 pb-3 mt-3">
        <div className=" flex flex-wrap justify-between items-center pb-2 font-semibold">
          <p className="flex gap-2">
            <Image fontSize={"small"} />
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
                    professionalProfile={professionalProfile}
                    setProfessionalProfile={setProfessionalProfile}
                  />
                ),
                title: "Change Cover Photo",
              }))
            }
          />{" "}
        </div>
        <div className="p-2">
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
              <p>No photo uploaded</p>
            </div>
          )}
        </div>
      </div>
      <div className="border-b border-b-neutral-300 pb-3 mt-3">
        <div className=" flex flex-wrap justify-between items-center pb-2 font-semibold">
          <p className="flex gap-2">
            <Info fontSize={"small"} />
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
                    setProfessionalProfile={setProfessionalProfile}
                    professionalProfile={professionalProfile}
                  />
                ),
                title: "Edit About Me",
              }))
            }
          />{" "}
        </div>
        <div className="p-2">
          <p className="mt-3" style={{ whiteSpace: "pre-wrap" }}>
            {professionalProfile?.about}
          </p>
        </div>
      </div>
      <div className="border-b border-b-neutral-300 pb-3 mt-3">
        <div className=" flex flex-wrap justify-between items-center pb-2 font-semibold">
          <p className="flex gap-2">
            <Book fontSize={"small"} />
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
                    professionalProfile={professionalProfile}
                    setProfessionalProfile={setProfessionalProfile}
                  />
                ),
                title: "Edit Subjects",
              }))
            }
          />{" "}
        </div>
        <div className="p-2 flex flex-row flex-wrap gap-2">
          {professionalProfile?.subjects.map((subject) => (
            <InlineItem item={subject.name} key={subject.id} />
          ))}
        </div>
      </div>


      <div className="mt-3">
        <div className="border-b border-b-neutral-300 ">
          <div className="flex flex-wrap justify-between items-center pb-2 font-semibold">
            <p className="flex gap-2 ">
              <Banknote width={20} />
              <span>Earnings</span>
            </p>

            <div className="flex items-center space-x-2">
              <span className="material-symbols-outlined text-lg font-semibold">{professionalProfile?.hourly_rate}/hr</span>
              <span
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: (
                      <SetupPaymentDetails 
                       serviceFee={serviceFee} 
                       professionalProfile={professionalProfile}
                       setProfessionalProfile={setProfessionalProfile}/>
                    ),
                    title: `Change Hourly rate`,
                  }))
                }
                className=" sm:flex  cursor-pointer items-center justify-center rounded-full border border-gray-300 p-2 hover:bg-gray-100  text-sm font-bold transition-all ">
                <span className="truncate"><Edit /></span>
              </span>

            </div>

          </div>

        </div>
      </div>



      <div className="mt-3">
        <div className="border-b border-b-neutral-300 ">
          <div className="flex flex-wrap justify-between items-center pb-2 font-semibold">
            <p className="flex gap-2 ">
              <Video width={20} />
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
                      setProfessionalProfile={setProfessionalProfile}
                      professionalProfile={professionalProfile}
                    />
                  ),
                  title: "Upload Introduction Video",
                }))
              }
            />{" "}
          </div>
          <div className="p-2">
            <div className="flex mt-5 w-full h-[200px] overflow-y-auto">
              {professionalProfile?.intro_video ? (
                <video
                  controls
                  className="w-full"
                  src={`${ENDPOINT + professionalProfile?.intro_video}`}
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
              <FileCheck width={20} />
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
                      professionalProfile={professionalProfile}
                      setProfessionalProfile={setProfessionalProfile}
                    />
                  ),
                  title: "Upload Your Resume",
                }))
              }
            />{" "}
          </div>
          <div className="p-2">
            <div className="flex mt-5">
              {professionalProfile?.cv ? (
                <div className="">
                  <div className="shadow-lg relative">
                    <PDFURLThumbnail
                      pdfUrl={`${ENDPOINT + professionalProfile?.cv}`}
                    />
                    <PictureAsPdfOutlined
                      fontSize="medium"
                      htmlColor="red"
                      className="absolute right-2 top-2"
                    />
                  </div>
                  <p>
                    {professionalProfile?.cv &&
                      professionalProfile?.cv.split("/").at(-1)}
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
            <Link width={20} />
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
                    setProfessionalProfile={setProfessionalProfile}
                    professionalProfile={professionalProfile}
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
            {professionalProfile?.instagram_page}
          </p>
          <p className="mt-3">
            <span>
              {" "}
              <LinkedIn fontSize="small" /> <strong>Instagram:</strong>
            </span>{" "}
            {professionalProfile?.linkedin_page}
          </p>
          <p className="mt-3">
            <span>
              {" "}
              <FacebookRounded fontSize="small" /> <strong>Instagram:</strong>
            </span>{" "}
            {professionalProfile?.facebook_page}
          </p>
        </div>
      </div>
    </div>
  ) : (
    <CircularLoading />
  );
}

export default EditProfessionalProfile;
