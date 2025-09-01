import React, { useState, useEffect, useRef } from "react";
import { Avatar, Button, TextInput } from "flowbite-react";
import {
  Send as SendIcon,
  AttachFile as AttachFileIcon,
  Close as CloseIcon,
  ArrowDownward as ArrowDownwardIcon,
} from "@mui/icons-material";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import { useUserContext } from "../../contexts/UserContext";
import CircularLoading from "../../components/CircularLoading";
import Chat from "./components/Chat";
import Assignments from "./components/Assignments";
import Participants from "./components/Participants";
import useResizeObserver from "use-resize-observer";

export default function VirtualClassroom() {
  const { user } = useUserContext();

  useEffect(() => {
    if (user) {
      setData(() => [
        {
          label: "Chat",
          value: "chat",
          content: <Chat />,
        },
        {
          label: "Assignments",
          value: "assignments",
          content: <Assignments />,
        },
        {
          label: "Participants",
          value: "participants",
          content: <Participants />,
        },
      ]);
    }
  }, [user]);

  const [activeTab, setActiveTab] = useState("chat");
  const [data, setData] = useState(null);

  const {
    ref: chatUI,
    width: chatUIWidth,
    height: headerHeight,
  } = useResizeObserver();
  console.log(chatUIWidth)
  return (

    <div className="h-screen flex flex-col bg-gray-900" ref={chatUI}>
      {/* Header */}

      {/* Tabs */}

      {data ? (
        <Tabs
          value={activeTab}
          onChange={(value) => setActiveTab(value)}
          className="w-full"
        >
          <div
            className="fixed text-white bg-gray-900 z-10
            "
            style={{ width: chatUIWidth }}
          >
            <div className="border-b p-4 z-20">
              <div className="flex items-center gap-3">
                <Avatar img="https://i.pravatar.cc/100?img=10" rounded />
                <div>
                  <div className="text-lg font-semibold">Virtual Classroom</div>
                  <div className="text-xs text-gray-500">
                    React Basics • Week 3
                  </div>
                </div>
              </div>
            </div>
            <TabsHeader
              className="rounded-none border-b border-neutral-200 bg-transparent p-0 flex-wrap flex flex-row gap-3"
              indicatorProps={{
                className:
                  "bg-transparent border-b-2 border-teal-700 shadow-none rounded-none",
              }}
            >
              {data.map(
                ({ label, value, hide }) =>
                  !hide && (
                    <Tab
                      key={value}
                      value={value}
                      onClick={() => setActiveTab(value)}
                      className={`${
                        activeTab === value ? "text-teal-700" : ""
                      } w-max text-sm  p-2`}
                    >
                      {label}
                    </Tab>
                  )
              )}
            </TabsHeader>
          </div>
          <TabsBody>
            {data.map(
              ({ value, content, hide }) =>
                !hide && (
                  <TabPanel key={value} value={value}>
                    {content}
                  </TabPanel>
                )
            )}
          </TabsBody>
        </Tabs>
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}
