import { PencilIcon } from "lucide-react";
import { useModalContext } from "../contexts/ModalContext";
import EditProfile from "../pages/account/profile/EditProfile";
import { ENDPOINT } from "../utils/env";
import Button from "./Button";
import UploadProfilePicture from "./UploadProfilePicture";

export default function PersonalInfo({ user }) {
  const { setModalStatus } = useModalContext();

  return (
    <div className=" capitalize">
      <div className="flex flex-row items-center gap-3">
        <div className="relative">
          {user?.avatar ? (
            <img
              className="md:w-15 md:h-15 h-15 w-15 mx-auto rounded-full"
              src={ENDPOINT + user?.avatar}
              alt={user?.first_name[0]}
            />
          ) : (
            <div className="md:w-15 md:h-15 h-15 w-15 rounded-full mx-auto bg-blue-50 items-center justify-center flex relative">
              <span className="text-2xl">{user?.first_name[0]}</span>
            </div>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              setModalStatus(() => ({
                isOpen: true,
                content: <UploadProfilePicture />,
                title: "Upload Profile Photo",
              }));
            }}
            className="h-5 cursor-pointer w-5 rounded-full bg-white absolute bottom-0 hover:bg-gray-200 -right-1 flex items-center justify-center border border-neutral-300"
          >
            <PencilIcon width={11} className="" />
          </button>
        </div>
        <div className="">
          {user && (
            <p className="font-semibold text-gray-600 leading-none overflow-hidden text-ellipsis">
              {user?.first_name} {user?.last_name}
            </p>
          )}
          {user?.username && (
            <p className="text-gray-500 overflow-hidden text-ellipsis w-[90%] sm:w-full text-xs">
              @{user?.username}
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2 mt-10">
        <p className="font-semibold">Personal Information</p>
      </div>
      <div className="p-3 flex flex-col gap-3">
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">SMID:</p> <p>{user?.public_id}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">First Name:</p> <p>{user?.first_name}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Last Name:</p> <p>{user?.last_name}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Phone Number:</p>
          {user?.phone_number}
        </div>
        <div>
          <Button
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: <EditProfile />,
                title: "Edit Profile",
              }))
            }
            text={"Edit Profile"}
          />
        </div>
      </div>
    </div>
  );
}
