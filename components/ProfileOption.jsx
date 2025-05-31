import { CheckCircleIcon } from "@heroicons/react/20/solid";
import { CircleOutlined } from "@mui/icons-material";
import React from "react";

function ProfileOption({ selected, profile, setSelectedProfileType }) {
  return (
    <div
      className={`max-w-sm p-3  rounded-2xl hover:bg-gray-100 ${
        profile.name == selected.name
          ? "border-2 border border-blue-500"
          : "border border-gray-300"
      } cursor-pointer`}
      onClick={() => setSelectedProfileType(() => profile)}
    >
      {" "}
      <div className="flex justify-between items-center">
        <h5 className="mb-2 text-lg font-semibold tracking-tight text-gray-900 ">
          {profile.title}
        </h5>
        <div className="">
          {profile?.name == selected.name ? (
            <CheckCircleIcon width={20} className="text-blue-500" />
          ) : (
            <CircleOutlined fontSize="small" className="text-blue-500" />
          )}
        </div>
      </div>
      <p className="text-xs font-normal text-gray-700 ">
        {profile.description}
      </p>
    </div>
  );
}

export default ProfileOption;
