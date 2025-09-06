import React, { useState } from "react";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import { useUserContext } from "../contexts/UserContext";
import CircularLoading from "./CircularLoading";
import useResizeObserver from "use-resize-observer";
import UserAccountMenu from "./UserAccountMenu";

export default function ClassRoomContainer({profile, data, userAccountMenuItems}) {
  const [activeTab, setActiveTab] = useState("chat");

  const { ref: classRoomUI, width: classRoomUIWidth } = useResizeObserver();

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
                  img={ENDPOINT + profile.student.passport_photograph}
                  rounded
                  className="md:hidden xl:visible"
                /> */}
                <div>
                  <div className="text-lg font-semibold text-white">
                    {profile.class.section.name}{" "}
                    {profile.class.index}
                  </div>
                  <div className="text-xs text-gray-500">
                    {profile.school.name}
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
