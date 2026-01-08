import React, { useEffect, useRef, useState } from "react";
import useResizeObserver from "use-resize-observer";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import PersonalDetails from "../../components/PersonalDetails";
import { useUserContext } from "../../contexts/UserContext";
import Invoices from "../../components/Invoices";

function AdminProfile() {
  const { user } = useUserContext();
  const { ref, width, height } = useResizeObserver();

  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative container" ref={ref}>
      <div className="">
        <span className="text-2xl font-semibold">
          My Profile
        </span>
      </div>
      <Tabs
        onSelect={(index) => setActiveTab(() => index)}
        className={`flex flex-col relative mt-10`}
      >
        <TabList className={`flex flex-wrap md:gap-1 gap-1 w-full bg-white`}>
          <Tab>
            <button
              type="button"
              className={`cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center text-sm md:px-3 px-2 py-1 hover:bg-black hover:text-white group text-black ${
                activeTab == 0 ? "bg-black text-white" : ""
              } `}
            >
              Personal
            </button>
          </Tab>
          <Tab>
            <button
              type="button"
              className={`cursor-pointer inline-flex flex-col items-center w-max  rounded-full justify-center px-3 text-sm py-1 hover:bg-black hover:text-white group text-black ${
                activeTab == 1 ? "bg-black text-white" : ""
              } `}
            >
              Billing
            </button>
          </Tab>
        </TabList>

        {user && (
          <div className="mt-5">
            <TabPanel>
              <PersonalDetails user={user} />
            </TabPanel>

            <TabPanel>
              <Invoices />
            </TabPanel>
          </div>
        )}
      </Tabs>
    </div>
  );
}

export default AdminProfile;
