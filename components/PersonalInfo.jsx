import { useModalContext } from "../contexts/ModalContext";
import EditProfile from "../pages/account/profile/EditProfile";
import Button from "./Button";

export default function PersonalInfo({user}) {
  const {setModalStatus} = useModalContext()

  return (
      <div className=" capitalize">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
          <p className="font-semibold">Personal Information</p>
        </div>
        <div className="p-3 flex flex-col gap-3">
          <div className="flex flex-wrap gap-5">
            <p className="font-semibold">Account ID:</p>{" "}
            <p>{user?.public_id}</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <p className="font-semibold">First Name:</p>{" "}
            <p>{user?.first_name}</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <p className="font-semibold">Last Name:</p> <p>{user?.last_name}</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <p className="font-semibold">Phone Number:</p>
            {user?.phone_number}
          </div>
          <div>
            <Button  onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: <EditProfile  />,
                    title: "Edit Profile",
                  }))
                } text={"Edit Profile"} />
          </div>
        </div>
      </div>
  );
}
