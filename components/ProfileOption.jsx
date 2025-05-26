import React from "react";

function ProfileOption({ selected, profile, setSelectedProfileType }) {
  return (
    <div
      className={`max-w-sm p-5  rounded-2xl hover:bg-gray-100 ${
        profile.name == selected.name ? "border-2 border border-blue-500" :'border border-gray-300'
      } cursor-pointer`}
      onClick={() => setSelectedProfileType(() => profile)}
    >
      <h5 className="mb-2 text-xl font-semibold tracking-tight text-gray-900 ">
        {profile.title}
      </h5>
      <p className="text-xs font-normal text-gray-700 ">
        {profile.description}
      </p>
    </div>
  );
}

export default ProfileOption;
