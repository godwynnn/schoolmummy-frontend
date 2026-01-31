import { useState } from "react";
import useResizeObserver from "use-resize-observer";
import ChatContainer from "./ChatContainer";
import CircularLoading from "./CircularLoading";
import UserAccountMenu from "./UserAccountMenu";

export default function ClassRoomContainer({ profile, userAccountMenuItems }) {
  const [activeTab, setActiveTab] = useState("chat");

  const { ref: classRoomUI, width: classRoomUIWidth } = useResizeObserver();

  return (
    <div className="h-screen flex flex-col bg-gray-900" ref={classRoomUI}>
      <div
        className="fixed  bg-gray-900 z-20
            "
        style={{ width: classRoomUIWidth }}
      >
        <div className="border-b p-2 flex justify-between">
          <div className="flex items-center gap-3">
            <div>
              <div className="text-lg font-semibold text-white">
                {profile.school_class?.name}
              </div>
              <div className="text-xs text-gray-500">{profile.name}</div>
            </div>
          </div>
          <div className="">
            <UserAccountMenu menuItems={userAccountMenuItems} />
          </div>
        </div>
      </div>
      {profile ? (
        <div>
          <ChatContainer profile={profile} />
        </div>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}
