import React, { useState } from "react";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
// import { useUserContext } from "../../../contexts/UserContext";
// import CircularLoading from "./CircularLoading";
import useResizeObserver from "use-resize-observer";
// import UserAccountMenu from "./UserAccountMenu";
import ChatContainer from "./ChatContainer";

export default function ClassroomContainer({ classroom }) {
  const { ref: classRoomUI, width: classRoomUIWidth } = useResizeObserver();

  return (
    <div className="h-screen flex flex-col bg-gray-900 overflow-hidden" ref={classRoomUI}>
      <div>
        <ChatContainer classroom={classroom} />
      </div>
    </div>
  );
}
