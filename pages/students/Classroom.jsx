import React, { useState, useEffect, useRef } from "react";
import { Avatar, Button, TextInput } from "flowbite-react";
import {
  Send as SendIcon,
  AttachFile as AttachFileIcon,
  Close as CloseIcon,
  ArrowDownward as ArrowDownwardIcon,
  PersonOutline,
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
import { useStudentProfileContext } from "../../contexts/student/StudentContext";
import ChatContainer from "../../components/ChatContainer";
import UserAccountMenu from "../../components/UserAccountMenu";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

export default function VirtualClassroom() {
  const [activeTab, setActiveTab] = useState("chat");
  const [data, setData] = useState(null);

  const { ref: classRoomUI, width: classRoomUIWidth } = useResizeObserver();
  const { studentProfile } = useStudentProfileContext();
  document.title = `E-Classroom - SchoolMummy`;
  useEffect(() => {
    if (studentProfile) {
      setData(() => [
        {
          label: "Chat",
          value: "chat",
          content: studentProfile ? (
            <ChatContainer profile={studentProfile} />
          ) : (
            <CircularLoading />
          ),
        },
        // {
        //   label: "Assignments",
        //   value: "assignments",
        //   content: <Assignments />,
        // },
        // {
        //   label: "Participants",
        //   value: "participants",
        //   content: <Participants />,
        // },
      ]);
    }
  }, [studentProfile]);

  const userAccountMenuItems = [
    { title: "Profile", icon: PersonOutline, to: "/student/profile" },
  ];
  return (
    <div className="h-screen flex flex-col bg-gray-900" ref={classRoomUI}>
      {/* Header */}

      {/* Tabs */}

      {data ? (
        <Tabs
          value={activeTab}
          onChange={(value) => setActiveTab(value)}
          className="w-full"
        >
          <div
            className="fixed  bg-gray-900 z-20
            "
            style={{ width: classRoomUIWidth }}
          >
            <div className="border-b p-2 flex justify-between">
              <div className="flex items-center gap-3">
                {/* <Avatar
                  img={ENDPOINT + studentProfile.student.passport_photograph}
                  rounded
                  className="md:hidden xl:visible"
                /> */}
                <div>
                  <div className="text-lg font-semibold text-white">
                    {studentProfile.class.section.name}{" "}
                    {studentProfile.class.index}
                  </div>
                  <div className="text-xs text-gray-500">
                    {studentProfile.school.name}
                  </div>
                </div>
              </div>
              <div className="">
                <UserAccountMenu menuItems={userAccountMenuItems} />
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
                        activeTab === value ? "text-teal-700" : "text-gray-300"
                      } w-max text-sm  p-2`}
                    >
                      {label}
                    </Tab>
                  )
              )}
            </TabsHeader>
          </div>
          <TabsBody className="">
            {data.map(
              ({ value, content, hide }) =>
                !hide && (
                  <TabPanel className="p-0" key={value} value={value}>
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
